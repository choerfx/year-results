import React from 'react';
import { useInView } from 'framer-motion';

export default function TextReveal({ children, mode = 'auto' }) {
  const ref = React.useRef(null);
  const visible = useInView(ref, { once: true, amount: 0 });
  let position = 0;

  function reveal(node) {
    if (Array.isArray(node)) return node.map((child, index) => <React.Fragment key={index}>{reveal(child)}</React.Fragment>);
    if (typeof node === 'string') {
      const words = mode === 'words' || (mode === 'auto' && node.trim().split(/\s+/).length <= 18);
      const parts = words ? node.split(/(\s+)/) : node.split(/(?<=\n)|(?<=[.!?…])(?=\s)/);
      return parts.map((part, index) => {
        if (!part.trim()) return part;
        const delay = Math.min(position++ * (words ? 65 : 160), words ? 1000 : 850);
        return <span key={index} className="text-reveal__piece" style={{ '--reveal-delay': delay + 'ms' }}>{part}</span>;
      });
    }
    if (React.isValidElement(node) && (typeof node.type === 'string' || node.type === React.Fragment) && node.props.children) {
      return React.cloneElement(node, {}, React.Children.map(node.props.children, reveal));
    }
    return node;
  }

  return <span ref={ref} className={'text-reveal' + (visible ? ' is-visible' : '')}>{reveal(children)}</span>;
}
