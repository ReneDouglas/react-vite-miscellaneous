
type Props = {
  children: React.ReactNode;
};

export function Heading(props: Props) {
  return <h1 className="text-3xl font-bold">{props.children}</h1>;
}