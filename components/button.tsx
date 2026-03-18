interface ButtonProps {
  href: string;
  children: string;
  download?: boolean;
}

export default function Button({
  href,
  children,
  download = false,
}: ButtonProps) {
  let href_value;
  if (download == true) {
    href_value = href;
  }
  return (
    <div>
      <a href={href} download={href_value} className="button">
        {children}
      </a>
    </div>
  );
}
