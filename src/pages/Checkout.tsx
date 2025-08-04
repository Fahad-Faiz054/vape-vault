import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import jsPDF from 'jspdf';

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orderForm, setOrderForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cod'
  });

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const generateInvoicePDF = (orderData: any) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('Vape Vault', 20, 30);
    doc.setFontSize(12);
    doc.text('Invoice', 20, 45);
    
    // Order details
    doc.text(`Order ID: ${orderData.orderId}`, 20, 60);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);
    doc.text(`Customer: ${orderData.name}`, 20, 80);
    doc.text(`Email: ${orderData.email}`, 20, 90);
    doc.text(`Phone: ${orderData.phone}`, 20, 100);
    doc.text(`Address: ${orderData.address}, ${orderData.city}`, 20, 110);
    doc.text(`Payment Method: ${orderData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}`, 20, 120);
    
    // Items
    doc.text('Items:', 20, 140);
    let yPos = 150;
    items.forEach((item, index) => {
      doc.text(`${index + 1}. ${item.name}`, 20, yPos);
      doc.text(`Qty: ${item.quantity}`, 120, yPos);
      doc.text(`PKR ${(item.price * item.quantity).toLocaleString()}`, 160, yPos);
      yPos += 10;
    });
    
    // Total
    yPos += 10;
    doc.setFontSize(14);
    doc.text(`Total: PKR ${totalPrice.toLocaleString()}`, 20, yPos);
    
    // Save PDF
    doc.save(`VapeVault-Invoice-${orderData.orderId}.pdf`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!orderForm.name || !orderForm.email || !orderForm.phone || !orderForm.address || !orderForm.city) {
      toast.error('Please fill in all required fields');
      return;
    }

    const orderId = `VB${Date.now()}`;
    const orderData = {
      ...orderForm,
      orderId,
      items,
      total: totalPrice,
      date: new Date().toISOString()
    };

    // Generate PDF invoice
    generateInvoicePDF(orderData);
    
    // Clear cart
    clearCart();
    
    toast.success('Order placed successfully! Your invoice has been downloaded.');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Checkout</h1>
          <p className="text-muted-foreground">
            Complete your order and get your invoice
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={orderForm.name}
                        onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={orderForm.email}
                        onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+92 300 1234567"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      placeholder="House/Flat No, Street, Area"
                      value={orderForm.address}
                      onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="Lahore, Karachi, Islamabad, etc."
                      value={orderForm.city}
                      onChange={(e) => setOrderForm({ ...orderForm, city: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Payment Method *</Label>
                    <RadioGroup
                      value={orderForm.paymentMethod}
                      onValueChange={(value) => setOrderForm({ ...orderForm, paymentMethod: value })}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod">Cash on Delivery (COD)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card">Card Payment (Coming Soon)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button type="submit" className="w-full" variant="cart" size="lg">
                    Place Order & Download Invoice
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <div className="flex-1">
                        <div className="font-medium truncate">{item.name}</div>
                        <div className="text-muted-foreground">Qty: {item.quantity}</div>
                      </div>
                      <span className="font-medium">
                        PKR {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="border-border" />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>PKR {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-vape-orange">PKR {totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <div className="bg-muted p-3 rounded-lg text-sm">
                  <p className="font-medium mb-1">Order includes:</p>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• Free shipping</li>
                    <li>• PDF invoice download</li>
                    <li>• 30-day return policy</li>
                    <li>• Customer support</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;