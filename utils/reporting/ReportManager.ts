import fs from 'fs';
import { ReportPaths } from '../../constants/ReportPaths';

export class ReportManager {

  static ensureFolders() {

   const folders = [
  ReportPaths.ROOT,
  ReportPaths.ACCESSIBILITY,
  ReportPaths.AUDIT,
  ReportPaths.SCREENSHOTS,
  ReportPaths.LIGHTHOUSE,
  ReportPaths.LOGS
];

    folders.forEach(folder => {
      if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
      }
    });

  }

  static screenshot(name: string) {
    return `${ReportPaths.SCREENSHOTS}/${name}.png`;
  }

  static accessibility(name: string) {
    return `${ReportPaths.ACCESSIBILITY}/${name}.a11y.json`;
  }

  static audit(name: string) {
    return `${ReportPaths.AUDIT}/${name}.json`;
  }

  static lighthouse() {
    return ReportPaths.LIGHTHOUSE;
  }

  static log(name: string) {
    return `${ReportPaths.LOGS}/${name}.log`;
  }
  static writeJson(filePath: string, data: any) {
  this.ensureFolders();

  fs.writeFileSync(
    filePath,
    JSON.stringify(data, null, 2)
  );
}

}