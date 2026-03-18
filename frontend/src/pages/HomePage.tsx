import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAssets, getSummary, createAsset, updateAsset, deleteAsset } from '../api/assets';
import type { Asset, AssetFormData } from '../types/asset';
import SummaryCards from '../components/SummaryCards';
import AssetTable from '../components/AssetTable';
import AssetModal from '../components/AssetModal';

const EMPTY_SUMMARY = {
  totalCurrentValue: 0,
  totalPurchaseValue: 0,
  totalPnl: 0,
  totalPnlRate: 0,
  assetCount: 0,
  brokerCount: 0,
  byType: {},
};

export default function HomePage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  const { data: assets = [] } = useQuery({ queryKey: ['assets'], queryFn: getAssets });
  const { data: summary = EMPTY_SUMMARY } = useQuery({ queryKey: ['summary'], queryFn: getSummary });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['assets'] });
    queryClient.invalidateQueries({ queryKey: ['summary'] });
  };

  const createMutation = useMutation({
    mutationFn: createAsset,
    onSuccess: () => { invalidate(); setModalOpen(false); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: AssetFormData }) => updateAsset(id, data),
    onSuccess: () => { invalidate(); setModalOpen(false); setEditingAsset(null); },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAsset,
    onSuccess: invalidate,
  });

  const handleSubmit = (data: AssetFormData) => {
    if (editingAsset) {
      updateMutation.mutate({ id: editingAsset.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditingAsset(null);
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('이 종목을 삭제하시겠습니까?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f0ea] px-8 py-8">
      <div className="max-w-6xl mx-auto">
        <SummaryCards summary={summary} />
        <AssetTable
          assets={assets}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <AssetModal
        open={modalOpen}
        asset={editingAsset}
        onClose={() => { setModalOpen(false); setEditingAsset(null); }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
