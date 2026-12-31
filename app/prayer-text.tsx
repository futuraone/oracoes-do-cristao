import { Fragment } from "react";

const red = "text-red-700 dark:text-red-400";

/** Remove as marcações <i>, para pesquisar e copiar só o texto. */
export const stripTags = (text: string) => text.replace(/<\/?i>/g, "");

/**
 * Exibe o texto de uma oração com as marcações litúrgicas:
 * "V.", "R." e "Oremos:" em vermelho, e a resposta inteira em negrito.
 * Trechos entre <i> e </i> ficam em itálico.
 */
export function PrayerText({ text }: { text: string }) {
  // Fica fora do laço para o itálico poder continuar na linha seguinte.
  let italic = false;

  const withItalics = (line: string) =>
    line.split(/(<\/?i>)/).map((part, position) => {
      if (part === "<i>" || part === "</i>") {
        italic = part === "<i>";
        return null;
      }
      return italic ? <em key={position}>{part}</em> : part;
    });

  return text.split("\n").map((line, position) => {
    const [, marker, prompt, rest] = line.match(
      /^(?:([VR]\.) )?(?:(Oremos:|Oremus:) )?(.*)$/,
    )!;

    return (
      <Fragment key={position}>
        {position > 0 && "\n"}
        <span className={marker === "R." ? "font-bold" : undefined}>
          {marker && <span className={red}>{marker} </span>}
          {prompt && <span className={red}>{prompt} </span>}
          {withItalics(rest)}
        </span>
      </Fragment>
    );
  });
}
