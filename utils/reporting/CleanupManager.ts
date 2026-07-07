import fs from 'fs';
import path from 'path';

export class CleanupManager {

  static cleanReports() {

    const folders = [
      'reports/accessibility',
      'reports/audit',
      'reports/screenshots',
      'reports/lighthouse',
      'reports/logs'
    ];

    for (const folder of folders) {

      if (!fs.existsSync(folder)) {
        continue;
      }

      const files = fs.readdirSync(folder);

      for (const file of files) {

        const filePath = path.join(folder, file);

        if (fs.statSync(filePath).isFile()) {
          fs.unlinkSync(filePath);
        }

      }

    }

    console.log('🧹 Old reports cleaned.');

  }

}