type propsMsg = { texto: string }

export function Mensagem(props: propsMsg) {
  return <h1>Olá, {props.texto}!</h1>
}