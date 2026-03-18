const supabase = require('../db/supabase');

const getAllAssets = async (req, res) => {
  const { data, error } = await supabase
    .from('assets')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ success: false, error: error.message });
  res.json({ success: true, data });
};

const createAsset = async (req, res) => {
  const {
    name, ticker, type = 'domestic_stock', broker, connection_type = 'manual',
    quantity, purchase_price, current_price, currency = 'KRW', memo
  } = req.body;

  if (!name || quantity == null || purchase_price == null || current_price == null) {
    return res.status(400).json({ success: false, error: '필수 항목이 누락되었습니다.' });
  }

  const { data, error } = await supabase
    .from('assets')
    .insert([{ name, ticker, type, broker, connection_type, quantity, purchase_price, current_price, currency, memo }])
    .select()
    .single();

  if (error) return res.status(500).json({ success: false, error: error.message });
  res.status(201).json({ success: true, data });
};

const updateAsset = async (req, res) => {
  const { id } = req.params;
  const {
    name, ticker, type, broker, connection_type,
    quantity, purchase_price, current_price, currency, memo
  } = req.body;

  const { data, error } = await supabase
    .from('assets')
    .update({ name, ticker, type, broker, connection_type, quantity, purchase_price, current_price, currency, memo })
    .eq('id', id)
    .select()
    .single();

  if (error) return res.status(500).json({ success: false, error: error.message });
  if (!data) return res.status(404).json({ success: false, error: '자산을 찾을 수 없습니다.' });
  res.json({ success: true, data });
};

const deleteAsset = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('assets')
    .delete()
    .eq('id', id);

  if (error) return res.status(500).json({ success: false, error: error.message });
  res.json({ success: true, data: null });
};

const getSummary = async (req, res) => {
  const { data: assets, error } = await supabase
    .from('assets')
    .select('quantity, purchase_price, current_price, type, broker');

  if (error) return res.status(500).json({ success: false, error: error.message });

  const totalCurrentValue = assets.reduce((sum, a) => sum + a.current_price * a.quantity, 0);
  const totalPurchaseValue = assets.reduce((sum, a) => sum + a.purchase_price * a.quantity, 0);
  const totalPnl = totalCurrentValue - totalPurchaseValue;
  const totalPnlRate = totalPurchaseValue > 0 ? (totalPnl / totalPurchaseValue) * 100 : 0;

  const brokers = [...new Set(assets.map(a => a.broker).filter(Boolean))];

  const byType = assets.reduce((acc, a) => {
    const value = a.current_price * a.quantity;
    acc[a.type] = (acc[a.type] || 0) + value;
    return acc;
  }, {});

  res.json({
    success: true,
    data: {
      totalCurrentValue,
      totalPurchaseValue,
      totalPnl,
      totalPnlRate,
      assetCount: assets.length,
      brokerCount: brokers.length,
      byType,
    },
  });
};

module.exports = { getAllAssets, createAsset, updateAsset, deleteAsset, getSummary };
