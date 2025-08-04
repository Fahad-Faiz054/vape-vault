import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Product, ProductCategory } from '@/types/product';
import { products } from '@/data/products';
import { toast } from 'sonner';
import { Trash2, Package, Plus, Edit } from 'lucide-react';

const AdminPanel = () => {
  const { user } = useAuth();
  const [adminProducts, setAdminProducts] = useState<Product[]>(products);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    originalPrice: '',
    image: '',
    category: 'devices' as ProductCategory,
    description: '',
    inStock: true
  });

  useEffect(() => {
    // Load products from localStorage if available
    const savedProducts = localStorage.getItem('vapevault-admin-products');
    if (savedProducts) {
      setAdminProducts(JSON.parse(savedProducts));
    }
  }, []);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const saveProducts = (updatedProducts: Product[]) => {
    setAdminProducts(updatedProducts);
    localStorage.setItem('vapevault-admin-products', JSON.stringify(updatedProducts));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newProduct.name || !newProduct.price || !newProduct.image || !newProduct.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    const product: Product = {
      id: `admin-${Date.now()}`,
      name: newProduct.name,
      price: parseInt(newProduct.price),
      originalPrice: newProduct.originalPrice ? parseInt(newProduct.originalPrice) : undefined,
      image: newProduct.image,
      category: newProduct.category,
      description: newProduct.description,
      inStock: newProduct.inStock,
      featured: false
    };

    const updatedProducts = [...adminProducts, product];
    saveProducts(updatedProducts);
    
    // Reset form
    setNewProduct({
      name: '',
      price: '',
      originalPrice: '',
      image: '',
      category: 'devices',
      description: '',
      inStock: true
    });

    toast.success('Product added successfully!');
  };

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = adminProducts.filter(p => p.id !== productId);
    saveProducts(updatedProducts);
    toast.success('Product deleted successfully!');
  };

  const handleToggleStock = (productId: string) => {
    const updatedProducts = adminProducts.map(p =>
      p.id === productId ? { ...p, inStock: !p.inStock } : p
    );
    saveProducts(updatedProducts);
    toast.success('Product stock status updated!');
  };

  const adminOnlyProducts = adminProducts.filter(p => p.id.startsWith('admin-'));
  const totalProducts = adminProducts.length;
  const inStockProducts = adminProducts.filter(p => p.inStock).length;
  const outOfStockProducts = totalProducts - inStockProducts;

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">
            Welcome, {user.name}! Manage your Vape Vault products here.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Package className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{totalProducts}</div>
              <div className="text-muted-foreground">Total Products</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-2xl font-bold">{inStockProducts}</div>
              <div className="text-muted-foreground">In Stock</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              </div>
              <div className="text-2xl font-bold">{outOfStockProducts}</div>
              <div className="text-muted-foreground">Out of Stock</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products">All Products</TabsTrigger>
            <TabsTrigger value="add-product">Add Product</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>Product Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {adminProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <h3 className="font-semibold">{product.name}</h3>
                          <p className="text-muted-foreground text-sm">
                            PKR {product.price.toLocaleString()} • {product.category}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant={product.inStock ? "secondary" : "destructive"}>
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </Badge>
                            {product.id.startsWith('admin-') && (
                              <Badge variant="outline">Admin Added</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleToggleStock(product.id)}
                        >
                          {product.inStock ? 'Mark Out of Stock' : 'Mark In Stock'}
                        </Button>
                        
                        {product.id.startsWith('admin-') && (
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="add-product">
            <Card>
              <CardHeader>
                <CardTitle>Add New Product</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-name">Product Name *</Label>
                      <Input
                        id="product-name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        placeholder="Enter product name"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="product-category">Category *</Label>
                      <select
                        id="product-category"
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as ProductCategory })}
                        className="w-full px-3 py-2 border border-input rounded-md"
                        required
                      >
                        <option value="devices">Devices</option>
                        <option value="e-juices">E-Juices</option>
                        <option value="pod-systems">Pod Systems</option>
                        <option value="disposable-vapes">Disposable Vapes</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="product-price">Price (PKR) *</Label>
                      <Input
                        id="product-price"
                        type="number"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        placeholder="0"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="product-original-price">Original Price (PKR)</Label>
                      <Input
                        id="product-original-price"
                        type="number"
                        value={newProduct.originalPrice}
                        onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                        placeholder="0 (optional)"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="product-image">Image URL *</Label>
                    <Input
                      id="product-image"
                      type="url"
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                      placeholder="https://example.com/product-image.jpg"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="product-description">Description *</Label>
                    <textarea
                      id="product-description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      placeholder="Enter product description"
                      className="w-full px-3 py-2 border border-input rounded-md min-h-[100px]"
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="product-in-stock"
                      checked={newProduct.inStock}
                      onChange={(e) => setNewProduct({ ...newProduct, inStock: e.target.checked })}
                    />
                    <Label htmlFor="product-in-stock">In Stock</Label>
                  </div>

                  <Button type="submit" className="w-full" variant="orange">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;