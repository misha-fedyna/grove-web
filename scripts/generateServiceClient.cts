import * as fs from 'fs';
import * as path from 'path';

import { config } from 'dotenv';
import { generate } from 'openapi-typescript-codegen';

config();

const clients = [
  {
    clientName: 'Core',
    swaggerUrl: process.env.NEXT_PUBLIC_CORE_URL + '/api-json',
  },
];

const exists = (path: string): Promise<boolean> => {
  return new Promise(resolve => fs.access(path, fs.constants.F_OK, err => resolve(!err)));
};

(async () => {
  const swaggerDirPath = path.join(__dirname, 'temp');
  if (!(await exists(swaggerDirPath))) {
    await fs.promises.mkdir(swaggerDirPath, { recursive: true });
  }

  for (const { clientName, swaggerUrl } of clients) {
    const swaggerFilepath = path.join(swaggerDirPath, `swagger_${clientName}.json`);
    const outputPath = path.join(__dirname, '..', 'clients');

    try {
      console.log(`Fetching swagger from: ${swaggerUrl}`);
      const apiDocs = await fetch(swaggerUrl).then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      });
      await fs.promises.writeFile(swaggerFilepath, JSON.stringify(apiDocs), 'utf-8');

      await generate({
        input: swaggerFilepath,
        output: outputPath,
        useUnionTypes: false,
      });
      console.log(`Success: ${clientName}`);
    } catch (err) {
      console.error(`Error generating ${clientName}:`, err);
    }
  }
})();
