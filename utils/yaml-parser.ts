import * as fs from 'fs';
import * as yaml from 'js-yaml';

export class YamlParser {
  static parse(filePath: string): unknown {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      return yaml.load(fileContent);
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      console.error(`Failed to parse YAML file: ${filePath}`, errorMessage);
      throw e;
    }
  }
}
