
import { Children, cloneElement, isValidElement } from 'react';

function renderHighlight(child) {
  if (!isValidElement(child)) {
    return child;
  }

  if (child.type === 'highlight') {
    return (
      <span className="text-emerald-brand underline-brand">
        {Children.map(child.props.children, renderHighlight)}
      </span>
    );
  }

  return cloneElement(
    child,
    undefined,
    Children.map(child.props.children, renderHighlight)
  );
}

export default function SectionTitle({
  children,
  align = 'center',
}) {
  const alignment =
    align === 'center' ? 'text-center' : 'text-left';

  return (
    <h2
      className={`
        text-3xl
        md:text-4xl
        font-extrabold
        tracking-tight
        ${alignment}
        leading-tight
        text-navy
      `}
    >
      {Children.map(children, renderHighlight)}
    </h2>
  );
}
