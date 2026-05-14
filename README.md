# sham-export-engine

Universal export engine for:
- Markdown
- HTML
- JSON
- Text

## Installation

```bash
npm install sham-export-engine
```

## Usage

```ts
import {
  exportMarkdown,
  exportHTML,
  exportJSON,
} from "sham-export-engine";

const data = {
  title: "My Notes",
  content: "Hello World",
};

exportMarkdown(data);
exportHTML(data);
exportJSON(data);
```

## Features

- Lightweight
- TypeScript support
- Easy integration
- Browser compatible

## License

MIT