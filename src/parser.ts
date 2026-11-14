import { SimpleMarkdown, rulesExtended } from "discord-markdown-parser";
import type { ParserRule } from "discord-markdown-parser/dist/simple-markdown";
import { extend } from "discord-markdown-parser/dist/utils/extend";

// modified from https://github.com/ItzDerock/discord-markdown-parser/pull/13
// with the bugs fixed

// Bullets are either *, +, -, or 1.
const LIST_BULLET = "[*+-]|\\d+\\."
const LIST_R = new RegExp(
  // structure:
  // - indent space
  // - list bullet
  // - one more space
  `^( *)(${LIST_BULLET}) ` +
    // - then get as much text as possible until we reach a newline and...
    "[\\s\\S]+?" +
    "(?:\\n|$)" +
    `(?=${
      "\\n|" + // another new line immediately, or
      "(?!\\1)|" + // a shallower indent on the next line, or
      `\\1(?=\\n*\\S)(?!(?:${LIST_BULLET}) )|` + // non-bullet text with same indent, or
      "$" // end of string
    })`,
);

const LIST_LOOKBEHIND_R = /(?:^|\n)( *)$/;

export const list: ParserRule = extend(
  {
    match: (source, state) => {
      const prevCaptureStr =
        state.prevCapture == null ? "" : state.prevCapture[0];
      const isStartOfLineCapture = LIST_LOOKBEHIND_R.exec(prevCaptureStr);

      if (isStartOfLineCapture) {
        return LIST_R.exec(source);
      } else {
        return null;
      }
    },
  },
  SimpleMarkdown.defaultRules.list,
);

export const parser = SimpleMarkdown.parserFor({
  ...rulesExtended,
  list,
});
