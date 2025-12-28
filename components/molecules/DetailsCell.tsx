import React from "react";

const DetailsCell: React.FC<PageTemplateProps> = ({ children }) => {
  const [children1, ...others] = React.Children.toArray(children);

  return (
    <div className="flex flex-col gap-2">
      <div className="text-sm text-inactive font-medium">{children1}</div>
      {others.map((component, index) => {
        return (
          <div className="flex items-center gap-2" key={index}>
            {component}
          </div>
        );
      })}
    </div>
  );
};

export default DetailsCell;
