import ExcelJs from 'exceljs';
import { test, expect } from '../utils/fixtures';

/**
 * MODERNIZED: Upload/Download File Handling
 * Tests Excel file manipulation and downloads
 */
interface Output {
  row: number;
  column: number;
}

interface ChangeConfig {
  rowChange: number;
  colChange: number;
}

async function writeExcelTest(
  searchText: string,
  replaceText: string,
  change: ChangeConfig,
  filePath: string,
): Promise<void> {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet('Sheet1');
  if (!worksheet) {
    throw new Error('Downloaded workbook does not contain a Sheet1 worksheet');
  }
  const output = await readExcel(worksheet, searchText);
  if (output.row < 1 || output.column < 1) {
    throw new Error(`Could not find "${searchText}" in the downloaded workbook`);
  }
  const cell = worksheet.getCell(output.row + change.rowChange, output.column + change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet: ExcelJs.Worksheet, searchText: string): Promise<Output> {
  let output: Output = { row: -1, column: -1 };
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output.row = rowNumber;
        output.column = colNumber;
      }
    });
  });
  return output;
}

// update Mango Price to 350. 
// writeExcelTest("Mango",350,{rowChange:0,colChange:2},"/Users/rahulshetty/downloads/excelTest.xlsx");
test('Upload download excel validation', async ({ page }) => {
  const textSearch = 'Mango';
  const updateValue = '350';
  await page.goto("/upload-download-test/index.html");
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;
  const filePath = test.info().outputPath(download.suggestedFilename() || 'download.xlsx');
  await download.saveAs(filePath);
  await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);
  await page.locator("#fileinput").setInputFiles(filePath);
  const textlocator = page.getByText(textSearch);
  const desiredRow = await page.getByRole('row').filter({ has: textlocator });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
});
