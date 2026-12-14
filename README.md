# Portfolio for Jared Hettinger

Built by Jared Hettinger

![Tests](https://github.com/kafkaesc/portfolio/actions/workflows/test.yml/badge.svg)
[![Coverage](https://codecov.io/gh/kafkaesc/portfolio/branch/main/graph/badge.svg)](https://codecov.io/gh/kafkaesc/portfolio)
![Lint](https://github.com/kafkaesc/portfolio/actions/workflows/lint.yml/badge.svg)
![Typecheck](https://github.com/kafkaesc/portfolio/actions/workflows/typecheck.yml/badge.svg)

This project is the portfolio site for Jared Hettinger, a full-stack software engineer. It's a single page site that provides details about professional experience, technical skills, and other projects. The site is a Next project hosted on AWS Amplify.

The portfolio is hosted at [https://www.jaredhettinger.io](https://www.jaredhettinger.io)

The full code for this project is hosted at [https://www.github.com/kafkaesc/portfolio](https://www.github.com/kafkaesc/portfolio)

## 📋 Prerequisites

- [Node 22.13+](https://nodejs.org) (for the built-in `node:sqlite` module)
- [pnpm](https://pnpm.io)

## 📦 Installation & Operation

After first downloading this project, run `pnpm install` to install the node modules.

Once the project is installed, running it just takes two steps:
1. Run `pnpm dev`
1. Open [http://localhost:3000](http://localhost:3000) in your browser of choice

## 🛠️ Tech Stack

- [Next 16](https://nextjs.org)
- [TypeScript 5](https://www.typescriptlang.org)
- [React 19](https://react.dev)
- [Tailwind 3](https://v3.tailwindcss.com)

## 🎯 Testing

This project uses Jest for unit testing.

- `pnpm test` - Runs tests and displays the test names and pass/fail results
- `pnpm test:coverage` - Runs tests and displays coverage across the project
- `pnpm test:watch` - Runs tests in watch mode, re-running affected tests automatically as files change

## ⚖️ License

© 2025 Jared Hettinger. All rights reserved.