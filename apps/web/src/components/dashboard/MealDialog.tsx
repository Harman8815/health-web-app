
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import Dialog from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MealEntry, MealType, Food } from "@/types/index";

interface MealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  foods: Food[];
  onSave: (entry: Omit<MealEntry, "id">) => void;
  editingEntry?: MealEntry | null;
}

const MEAL_TYPES: { value: MealType; label: string; icon: string }[] = [
  { value: "breakfast", label: "Breakfast", icon: "🌅" },
  { value: "lunch", label: "Lunch", icon: "☀️" },
  { value: "dinner", label: "Dinner", icon: "🌙" },
  { value: "snack", label: "Snack", icon: "🍎" },
];

export default function MealDialog({
  open,
  onOpenChange,
  foods,
  onSave,
  editingEntry,
}: MealDialogProps) {
  const [selectedFood, setSelectedFood] = useState<Food | null>(
    editingEntry
      ? foods.find((f) => f.id === editingEntry.foodId) ?? null
      : null,
  );
  const [quantity, setQuantity] = useState<string>(
    editingEntry ? String(editingEntry.quantity) : "1",
  );
  const [servingSize, setServingSize] = useState<string>(
    editingEntry ? String(editingEntry.servingSize) : "",
  );
  const [mealType, setMealType] = useState<MealType>(
    editingEntry ? editingEntry.mealType : "breakfast",
  );
  const [date, setDate] = useState<string>(
    editingEntry ? editingEntry.date : new Date().toISOString().split("T")[0],
  );

  const isEditMode = !!editingEntry;

  const handleSave = () => {
    if (!selectedFood || !quantity || !servingSize) return;

    const qty = parseFloat(quantity);
    const serving = parseFloat(servingSize);
    const calories = Math.round((selectedFood.calories / selectedFood.servingSize) * serving * qty);

    onSave({
      foodId: selectedFood.id,
      foodName: selectedFood.name,
      quantity: qty,
      servingSize: serving,
      servingUnit: selectedFood.servingUnit,
      mealType,
      date,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      calories,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={isEditMode ? "Edit Meal" : "Log New Meal"}>
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Food</label>
          <select
            value={selectedFood?.id ?? ""}
            onChange={(e) => {
              const food = foods.find((f) => f.id === e.target.value);
              setSelectedFood(food ?? null);
              if (food) setServingSize(String(food.servingSize));
            }}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
          >
            <option value="" disabled>
              Select a food
            </option>
            {foods.map((food) => (
              <option key={food.id} value={food.id}>
                {food.name} ({food.servingSize}{food.servingUnit})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              min="0.1"
              step="0.1"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Serving Size ({selectedFood?.servingUnit ?? "g"})</label>
            <input
              type="number"
              value={servingSize}
              onChange={(e) => setServingSize(e.target.value)}
              min="0.1"
              step="0.1"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Meal Type</label>
          <div className="grid grid-cols-2 gap-2">
            {MEAL_TYPES.map((mt) => (
              <button
                key={mt.value}
                onClick={() => setMealType(mt.value)}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-3 rounded-lg border text-sm transition-colors",
                  mealType === mt.value
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50",
                )}
              >
                <span>{mt.icon}</span>
                <span>{mt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!selectedFood || !quantity || !servingSize}>
            {isEditMode ? "Save Changes" : <><Plus size={18} className="mr-2" />Log Meal</>}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
