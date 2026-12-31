$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$destination = Join-Path $root '../../public/illustrations'
New-Item -ItemType Directory -Force -Path $destination | Out-Null
$existing = @(
  @{ Source='1969.svg'; Name='fir.svg'; Colors=@{'#00853f'='#c9a767';'#ee3224'='#aa754e';'#ffd200'='#f3dfaa'}; DefaultFill='#23392c' },
  @{ Source='Christmas_Bell_193.svg'; Name='bell.svg'; Colors=@{'#2e5d3a'='#dabb7d'}; DefaultFill='#dabb7d' },
  @{ Source='346337.svg'; Name='star.svg'; Colors=@{'#000000'='#e5c27b'}; DefaultFill='#e5c27b' },
  @{ Source='46813.svg'; Name='letter.svg'; Colors=@{'#000000'='#735738';'#ffffff'='#f0dfb8';'#d6fffc'='#c7a86c'}; DefaultFill='#c7a86c' }
)
foreach ($item in $existing) {
  $content = [IO.File]::ReadAllText((Join-Path (Join-Path $root 'originals') $item.Source))
  foreach ($color in $item.Colors.Keys) {
    $content = [regex]::Replace($content, [regex]::Escape($color), $item.Colors[$color], 'IgnoreCase')
  }
  $document = New-Object System.Xml.XmlDocument
  $document.PreserveWhitespace = $true
  $document.LoadXml($content)
  $document.DocumentElement.SetAttribute('fill', $item.DefaultFill)
  [IO.File]::WriteAllText((Join-Path $destination $item.Name), $document.OuterXml, (New-Object System.Text.UTF8Encoding($false)))
}

function Convert-ToGold {
  param([string]$Color)
  $hex = $Color.TrimStart('#')
  if ($hex.Length -eq 3) { $hex = -join ($hex.ToCharArray() | ForEach-Object { "$_$_" }) }
  if ($hex.Length -ne 6) { return $Color }
  $r = [Convert]::ToInt32($hex.Substring(0,2),16)
  $g = [Convert]::ToInt32($hex.Substring(2,2),16)
  $b = [Convert]::ToInt32($hex.Substring(4,2),16)
  $light = .2126*$r + .7152*$g + .0722*$b
  if ($light -gt 247) { return 'none' }
  if ($light -lt 65) { return '#e1bd79' }
  if ($light -lt 125) { return '#cba665' }
  if ($light -lt 185) { return '#b18e54' }
  return '#8d7447'
}

$months = @(
  @{Source='Snowflake_01.svg';Name='snowflake.svg'},
  @{Source='182783.svg';Name='rose.svg'},
  @{Source='354241.svg';Name='daffodil.svg'},
  @{Source='259279.svg';Name='daisy-wreath.svg'},
  @{Source='102403.svg';Name='butterfly.svg'},
  @{Source='551.svg';Name='sun.svg'},
  @{Source='7406.svg';Name='sunflower.svg'},
  @{Source='81643.svg';Name='maple.svg'},
  @{Source='245385.svg';Name='acorns.svg'},
  @{Source='229927.svg';Name='candle.svg'},
  @{Source='Christmas_Winter_Scene_94.svg';Name='winter.svg'}
)
foreach ($item in $months) {
  $document = New-Object System.Xml.XmlDocument
  $document.PreserveWhitespace = $true
  $document.Load((Join-Path (Join-Path $root 'originals') $item.Source))
  $document.DocumentElement.SetAttribute('fill','#e1bd79')
  foreach ($element in $document.SelectNodes('//*')) {
    if ($element.NamespaceURI -ne 'http://www.w3.org/2000/svg') { continue }
    foreach ($attribute in @('fill','stroke','style')) {
      if (!$element.HasAttribute($attribute)) { continue }
      $value = $element.GetAttribute($attribute)
      $value = [regex]::Replace($value, '(?i)#[0-9a-f]{6}\b|#[0-9a-f]{3}\b', {
        param($match)
        if ($item.Name -eq 'sun.svg' -and $match.Value -eq '#FFE292') { return '#253b2d' }; Convert-ToGold $match.Value
      })
      if ($value -eq 'black') { $value = '#e1bd79' }
      if ($value -eq 'white') { $value = 'none' }
      $element.SetAttribute($attribute,$value)
    }
  }
  [IO.File]::WriteAllText((Join-Path $destination $item.Name), $document.OuterXml, (New-Object System.Text.UTF8Encoding($false)))
}



