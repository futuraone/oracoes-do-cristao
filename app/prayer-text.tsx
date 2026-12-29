import { Fragment } from "react";

/**
 * Exibe o texto de uma oração com as marcações litúrgicas:
 * "V.", "R." e "Oremos:" em vermelho, e a resposta inteira em negrito.
 */
export function PrayerText({ text }: { text: string }) {
  return text.split("\n").map((line, position) => {
    const [, marker, rest] =
      line.match(/^([VR]\.|Oremos:|Oremus:) (.*)$/) ?? [];

    return (
      <Fragment key={position}>
        {position > 0 && "\n"}
        {marker ? (
          <span className={marker === "R." ? "font-bold" : undefined}>
            <span className="text-red-700 dark:text-red-400">{marker}</span>{" "}
            {rest}
          </span>
        ) : (
          line
        )}
      </Fragment>
    );
  });
}
