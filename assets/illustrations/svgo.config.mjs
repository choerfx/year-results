export default {
  multipass: true,
  floatPrecision: 12,
  plugins: [{
    name: 'preset-default',
    params: {
      overrides: {
        convertPathData: { floatPrecision: 12 },
        cleanupNumericValues: { floatPrecision: 12 },
        cleanupIds: false
      }
    }
  }]
};
