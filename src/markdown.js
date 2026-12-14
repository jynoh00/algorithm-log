import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js/lib/core";
import cpp from "highlight.js/lib/languages/cpp";
import python from "highlight.js/lib/languages/python";
import java from "highlight.js/lib/languages/java";

hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("python", python);
hljs.registerLanguage("java", java);

const marked = new Marked(
  markedHighlight({
    emptyLangClass: "hljs",
    langPrefix: "hljs language-",
    highlight(code, lang) {
      // 등록되지 않은 언어는 그대로 두면 marked가 이스케이프한다
      if (!lang || !hljs.getLanguage(lang)) return code;
      return hljs.highlight(code, { language: lang }).value;
    },
  }),
);

export function renderMarkdown(source) {
  return marked.parse(source);
}
