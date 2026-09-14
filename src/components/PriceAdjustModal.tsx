import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Percent, TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PriceAdjustModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productCount: number;
  sampleTotal: number;
  onApply: (percent: number) => void;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export function PriceAdjustModal({
  open,
  onOpenChange,
  productCount,
  sampleTotal,
  onApply,
}: PriceAdjustModalProps) {
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const [value, setValue] = useState('10');

  useEffect(() => {
    if (open) {
      setDirection('up');
      setValue('10');
    }
  }, [open]);

  const numeric = Math.abs(parseFloat(value.replace(',', '.')));
  const isValid = !Number.isNaN(numeric) && numeric > 0 && numeric <= 100000;
  const percent = direction === 'up' ? numeric : -numeric;
  const newTotal = isValid ? sampleTotal * (1 + percent / 100) : sampleTotal;

  const handleApply = () => {
    if (!isValid) return;
    onApply(percent);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Ajustar Preços (%)</DialogTitle>
          <DialogDescription>
            Aplique um aumento ou desconto percentual em todos os {productCount} produto
            {productCount !== 1 ? 's' : ''} deste catálogo.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              variant={direction === 'up' ? 'default' : 'outline'}
              onClick={() => setDirection('up')}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Aumentar
            </Button>
            <Button
              type="button"
              variant={direction === 'down' ? 'default' : 'outline'}
              onClick={() => setDirection('down')}
            >
              <TrendingDown className="mr-2 h-4 w-4" />
              Diminuir
            </Button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="percent">Porcentagem</Label>
            <div className="relative">
              <Input
                id="percent"
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleApply()}
                className="pr-9"
                autoFocus
              />
              <Percent className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[5, 10, 15, 20, 30].map((preset) => (
              <Button
                key={preset}
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setValue(String(preset))}
              >
                {preset}%
              </Button>
            ))}
          </div>

          <div className="rounded-lg border border-border/60 bg-muted/40 p-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Soma atual</span>
              <span className="font-medium">{formatPrice(sampleTotal)}</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-muted-foreground">Após o ajuste</span>
              <span
                className={cn(
                  'font-serif font-bold',
                  direction === 'up' ? 'text-primary' : 'text-destructive'
                )}
              >
                {formatPrice(newTotal)}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleApply} disabled={!isValid}>
            Aplicar ajuste
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
