import { CleanupManager } from '../../utils/reporting/CleanupManager';
import { ReportManager } from '../../utils/reporting/ReportManager';

async function globalSetup() {
  CleanupManager.cleanReports();
  ReportManager.ensureFolders();

  console.log('🚀 Shopify-QA-Master initialized.');
}

export default globalSetup;