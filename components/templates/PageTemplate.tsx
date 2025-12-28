import React from "react";

const PageTemplate: React.FC<PageTemplateProps> = ({ children }) => {
  const [children1, ...children2] = React.Children.toArray(children);

  return (
    <main className="pt-8">
      <section className="container mx-auto">{children1}</section>
      {children2.map((child, index) => {
        return (
          <section key={index} className="w-full">
            {child}
          </section>
        );
      })}
    </main>
  );
};

export default PageTemplate;
