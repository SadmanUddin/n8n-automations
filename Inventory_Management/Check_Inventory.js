const rows = $input.all();
const today = new Date();
const expiringSoonDays = 3;

const lowStock = [];
const expiringSoon = [];
const healthy = [];

for (const row of rows) {
  const item = row.json;

  const currentStock = Number(item.current_stock || 0);
  const minimumStock = Number(item.minimum_stock || 0);
  const reorderQuantity = Number(item.reorder_quantity || 0);
  const expiryDate = item.expiry_date ? new Date(item.expiry_date) : null;

  const output = {
    item_name: item.item_name || '',
    current_stock: currentStock,
    minimum_stock: minimumStock,
    reorder_quantity: reorderQuantity,
    unit: item.unit || '',
    expiry_date: item.expiry_date || '',
    supplier: item.supplier || '',
    last_updated: item.last_updated || ''
  };

  if (currentStock < minimumStock) {
    lowStock.push(output);
  }

  if (expiryDate) {
    const diffMs = expiryDate - today;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays >= 0 && diffDays <= expiringSoonDays) {
      expiringSoon.push(output);
    }
  }

  if (currentStock >= minimumStock) {
    healthy.push(output);
  }
}

return [
  {
    json: {
      lowStock,
      expiringSoon,
      healthyCount: healthy.length,
      lowStockCount: lowStock.length,
      expiringSoonCount: expiringSoon.length
    }
  }
];