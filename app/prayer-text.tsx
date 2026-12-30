import { Fragment } from "react";

const red = "text-red-700 dark:text-red-400";

/**
 * Exibe o texto de uma oração com as marcações litúrgicas:
 * "V.", "R." e "Oremos:" em vermelho, e a resposta inteira em negrito.
 */
export function PrayerText({ text }: { text: string }) {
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
          {rest}
        </span>
      </Fragment>
    );
  });
}
