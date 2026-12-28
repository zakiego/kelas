// Other right answers to the Docker steps, and wrong ones beginners write.
const lines = (...l) => l.join("\n")
const CMD = 'CMD ["node", "server.js"]'
const ALL = ["COPY . .", "RUN npm ci"]

export default {
  "docker-and-deploys/the-recipe step 2": {
    right: [
      "RUN npm install",
      "run npm ci",
      "# libraries\nRUN npm ci --omit=dev",
      'RUN ["npm", "ci"]',
      "RUN npm clean-install",
      "RUN npm --omit=dev ci && rm -rf /tmp/cache",
    ],
    wrong: [
      "npm ci",
      "CMD npm ci",
      "COPY node_modules .",
      "RUN npm",
      "RUN node server.js",
      "RUN npm ci && node server.js",
      "RUN install npm ci",
      'RUN "npm ci"',
      "RUN echo npm ci",
      "RUN npm install -g npm",
      "RUN npm ci\nRUN rm -rf node_modules",
      "RUN yarn install",
      "RUN <<EOT\nnpm ci\nEOT",
    ],
  },
  "docker-and-deploys/the-recipe step 4": {
    right: [
      lines("COPY package*.json ./", "RUN npm ci", "COPY . .", CMD),
      lines("COPY . .", "RUN npm install", "CMD node server.js"),
      lines("COPY . /app", "RUN npm ci", 'ENTRYPOINT ["node", "server.js"]'),
      lines(...ALL, 'ENTRYPOINT ["node"]', 'CMD ["server.js"]'),
      lines(...ALL, 'CMD ["npm", "start"]'),
      lines(...ALL, 'CMD ["node", "."]'),
      lines("COPY . ./", "RUN npm ci", "EXPOSE 3000", "USER node", CMD),
      lines(
        "COPY package.json package-lock.json server.js menu.js ./",
        "RUN npm ci",
        CMD
      ),
      lines(
        'COPY --chown=node:node ["package.json", "package-lock.json", "./"]',
        "RUN npm ci",
        "COPY *.js ./",
        CMD
      ),
    ],
    wrong: [
      lines("RUN npm ci", "COPY . .", CMD),
      lines("COPY . .", CMD),
      lines(...ALL),
      lines("COPY server.js .", "RUN npm ci", CMD),
      lines(...ALL, "RUN node server.js"),
      lines(...ALL, "RUN node server.js", CMD),
      lines("COPY .", "RUN npm ci", CMD),
      lines("COPY . app", "RUN npm ci", CMD),
      lines("COPY . /src", "RUN npm ci", CMD),
      lines("COPY . /", "RUN npm ci", CMD),
      lines(...ALL, "WORKDIR /srv", CMD),
      lines("COPY server.js menu.js", "RUN npm ci", CMD),
      lines(...ALL, 'CMD ["node server.js"]'),
      lines(...ALL, 'CMD "node server.js"'),
      lines(...ALL, "CMD ['node', 'server.js']"),
      lines(...ALL, 'CMD ["node", "server.js"'),
      lines(...ALL, 'CMD ["node", "menu.js"]'),
      lines(...ALL, 'CMD ["node", "index.js"]'),
      lines(...ALL, "CMD server.js"),
      lines(...ALL, CMD, 'CMD ["npm", "test"]'),
    ],
  },
  "docker-and-deploys/layers step 3": {
    right: [
      lines(
        "COPY package.json package-lock.json ./",
        "RUN npm ci",
        "COPY . .",
        "CMD node server.js"
      ),
      lines(
        "COPY package*.json .",
        "RUN npm ci",
        "COPY server.js menu.js ./",
        CMD
      ),
      lines("COPY package*.json ./", "RUN npm install", "COPY . /app", CMD),
      lines("COPY package.json ./", "RUN npm install", "COPY . .", CMD),
    ],
    wrong: [
      lines("COPY . .", "RUN npm ci", CMD),
      lines("COPY package*.json ./", "COPY . .", "RUN npm ci", CMD),
      lines("RUN npm ci", "COPY package*.json ./", "COPY . .", CMD),
      lines("COPY package*.json ./", "RUN npm ci", CMD),
      lines("COPY package*.json ./", "RUN npm ci", "COPY . ."),
      lines("COPY package*.json /tmp/", "RUN npm ci", "COPY . .", CMD),
      lines("COPY package*.json server.js ./", "RUN npm ci", "COPY . .", CMD),
      lines(
        "COPY package*.json ./",
        "RUN npm ci",
        "FROM node:24",
        "COPY . .",
        CMD
      ),
    ],
  },
  "docker-and-deploys/settings-and-secrets step 2": {
    right: [
      "node_modules\n.env",
      "node_modules/\n.env*\n.git",
      "# stays home\n**/node_modules\n**/.env",
      "node_modules/*\n/.env",
      "**/node_modules/**\n.env",
    ],
    wrong: [
      ".env",
      "node_modules",
      "*",
      ".env, node_modules",
      ".env node_modules",
      "COPY .env\nCOPY node_modules",
      ".env\nnode_modules\npackage.json",
      ".env\nnode_modules\nphotos",
    ],
  },
  "docker-and-deploys/checkpoint-basic step 3": {
    right: [
      lines("COPY package.json package-lock.json ./", "RUN npm ci", "COPY . ."),
      lines(
        "COPY package*.json ./",
        "RUN npm install",
        "COPY photos ./photos",
        "COPY server.js .",
        "COPY menu.js ."
      ),
    ],
    wrong: [
      lines("COPY . .", "RUN npm ci"),
      lines("COPY package*.json ./", "RUN npm ci", "COPY server.js ."),
      lines("COPY . ."),
      lines("RUN npm ci", "COPY . ."),
      lines("COPY package*.json ./", "RUN npm ci", "COPY . app"),
      lines("COPY package*.json ./", "RUN npm ci", "COPY server.js menu.js ./"),
    ],
  },
  "docker-and-deploys/checkpoint-basic step 4": {
    right: ["node_modules\n.env", ".env*\nnode_modules/"],
    wrong: [
      ".env",
      "node_modules",
      "*\n!server.js",
      ".env\n*.js\nnode_modules",
      ".env\nnode_modules\n**/*.jpg",
    ],
  },
}
