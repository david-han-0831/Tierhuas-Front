"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Minus, Trash2 } from "lucide-react"

interface QuickSaleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface SaleItem {
  id: string
  product: string
  price: number
  quantity: number
}

export function QuickSaleDialog({ open, onOpenChange }: QuickSaleDialogProps) {
  const [items, setItems] = useState<SaleItem[]>([])
  const [newItem, setNewItem] = useState({
    product: "",
    price: "",
    quantity: 1,
  })
  const [paymentAccount, setPaymentAccount] = useState("")

  const addItem = () => {
    if (newItem.product && newItem.price) {
      const item: SaleItem = {
        id: Date.now().toString(),
        product: newItem.product,
        price: Number.parseFloat(newItem.price),
        quantity: newItem.quantity,
      }
      setItems([...items, item])
      setNewItem({ product: "", price: "", quantity: 1 })
    }
  }

  const updateQuantity = (id: string, change: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)))
  }

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0 || !paymentAccount) return

    // Here you would typically send the data to your API
    console.log("Quick sale data:", { items, paymentAccount, total })
    onOpenChange(false)
    // Reset form
    setItems([])
    setNewItem({ product: "", price: "", quantity: 1 })
    setPaymentAccount("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Quick Sale</DialogTitle>
          <DialogDescription>Create a simple sale transaction quickly</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Add Item Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="product">Product</Label>
                    <Select
                      value={newItem.product}
                      onValueChange={(value) => setNewItem({ ...newItem, product: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select product" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="chicken-treats">Chicken Treats</SelectItem>
                        <SelectItem value="beef-jerky">Beef Jerky</SelectItem>
                        <SelectItem value="salmon-bites">Salmon Bites</SelectItem>
                        <SelectItem value="veggie-mix">Veggie Mix</SelectItem>
                        <SelectItem value="training-treats">Training Treats</SelectItem>
                        <SelectItem value="dental-chews">Dental Chews</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      type="number"
                      min="1"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({ ...newItem, quantity: Number.parseInt(e.target.value) || 1 })}
                    />
                  </div>
                  <div className="flex items-end">
                    <Button type="button" onClick={addItem} className="w-full">
                      <Plus className="mr-2 h-4 w-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Items List */}
            {items.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <Label>Items</Label>
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <span className="font-medium">{item.product}</span>
                          <span className="text-sm text-muted-foreground ml-2">${item.price.toFixed(2)} each</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button type="button" variant="outline" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button type="button" variant="outline" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button type="button" variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                        <div className="w-20 text-right font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                    ))}
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold text-lg">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Payment Account */}
            <div className="space-y-2">
              <Label htmlFor="account">Payment Account</Label>
              <Select value={paymentAccount} onValueChange={setPaymentAccount}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment account" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="square">Square</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="kakaopay">KakaoPay</SelectItem>
                  <SelectItem value="business-checking">Business Checking</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={items.length === 0 || !paymentAccount}>
              Complete Sale
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
