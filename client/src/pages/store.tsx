import { useState } from "react";
import { Link } from "wouter";
import { SiX, SiInstagram, SiDiscord } from "react-icons/si";
import { ShoppingCart, ChevronDown, Plus, Minus, X, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

const products = [
  {
    id: "1",
    title: "Katsuya Terada Tote Bag",
    artist: "Katsuya Terada",
    price: 30.00,
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "2",
    title: "Wayne Barlowe Tote Bag",
    artist: "Wayne Barlowe",
    price: 30.00,
    image: "/attached_assets/image_1768870795003.png",
    soldOut: true,
  },
  {
    id: "3",
    title: "Jeff Simpson Tote Bag",
    artist: "Jeff Simpson",
    price: 30.00,
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "4",
    title: "Tobias Kwan Tote Bag",
    artist: "Tobias Kwan",
    price: 30.00,
    image: "/attached_assets/image_1768870795003.png",
    soldOut: true,
  },
  {
    id: "5",
    title: "Jingna Zhang Tote Bag",
    artist: "Jingna Zhang",
    price: 30.00,
    image: "/attached_assets/image_1768870763586.png",
    soldOut: true,
  },
  {
    id: "6",
    title: "Beatrice Blue Tote Bag",
    artist: "Beatrice Blue",
    price: 30.00,
    image: "/attached_assets/image_1768870795003.png",
    soldOut: false,
  },
  {
    id: "7",
    title: "Entei Ryu Tote Bag",
    artist: "Entei Ryu",
    price: 30.00,
    image: "/attached_assets/image_1768870763586.png",
    soldOut: false,
  },
  {
    id: "8",
    title: "Jing Liang Tote Bag",
    artist: "Jing Liang",
    price: 30.00,
    image: "/attached_assets/image_1768870795003.png",
    soldOut: false,
  },
  {
    id: "9",
    title: "Weilin Zhang Tote Bag",
    artist: "Weilin Zhang",
    price: 30.00,
    image: "/attached_assets/image_1768870763586.png",
    soldOut: false,
  },
];

export default function StorePage() {
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const addToCart = (product: typeof products[0]) => {
    if (product.soldOut) {
      toast({
        title: "Sold Out",
        description: "This item is currently sold out.",
        variant: "destructive",
      });
      return;
    }

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1,
      }];
    });

    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === productId) {
          const newQuantity = item.quantity + delta;
          if (newQuantity <= 0) return item;
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/80">
        <div className="flex h-14 items-center px-4 md:px-8">
          <Link href="/" className="flex items-center mr-8" data-testid="link-store-logo">
            <span className="text-xl font-serif text-white border-b border-white/50">Cara</span>
            <span className="text-[10px] text-zinc-500 ml-1 mt-1">blog</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300 transition-colors">
                Blog <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  <Link href="/blog">All Posts</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Art Challenges
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Dev Blog
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Editorial Features
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/store" className="px-3 py-2 text-sm text-white">
              Shop
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-400 hover:text-zinc-300 transition-colors">
                About <ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-zinc-700">
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Cara's Features
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  <Link href="/about">About Cara</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  Join Our Team
                </DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white focus:text-white focus:bg-zinc-800">
                  FAQ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/contact" className="px-3 py-2 text-sm text-zinc-400 hover:text-white transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4 ml-auto">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors hidden sm:block" data-testid="link-twitter">
              <SiX className="h-4 w-4" />
            </a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors hidden sm:block" data-testid="link-instagram">
              <SiInstagram className="h-4 w-4" />
            </a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors hidden sm:block" data-testid="link-discord">
              <SiDiscord className="h-4 w-4" />
            </a>
            
            {/* Cart */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="text-zinc-400 hover:text-white relative transition-colors" data-testid="button-cart">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center animate-in zoom-in duration-200">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="bg-zinc-900 border-zinc-800 text-white w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle className="text-white">Shopping Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                      <p className="text-zinc-400">Your cart is empty</p>
                    </div>
                  ) : (
                    <>
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-3 p-3 bg-zinc-800/50 rounded-lg" data-testid={`cart-item-${item.id}`}>
                          <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-white truncate">{item.title}</h4>
                            <p className="text-sm text-zinc-400">${item.price.toFixed(2)}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1 hover:bg-zinc-700 rounded transition-colors"
                                data-testid={`decrease-${item.id}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm w-6 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1 hover:bg-zinc-700 rounded transition-colors"
                                data-testid={`increase-${item.id}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-zinc-700 rounded text-zinc-400 hover:text-white transition-colors"
                            data-testid={`remove-${item.id}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <div className="border-t border-zinc-700 pt-4 space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-zinc-400">Subtotal</span>
                          <span className="text-white font-medium">${cartTotal.toFixed(2)}</span>
                        </div>
                        <Button className="w-full bg-white text-black hover:bg-zinc-200" data-testid="button-checkout">
                          Checkout
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile menu */}
            <button 
              className="md:hidden text-zinc-400 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-zinc-800 bg-black p-4 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-2">
              <Link href="/blog" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">Blog</Link>
              <Link href="/store" className="px-3 py-2 text-sm text-white">Shop</Link>
              <Link href="/about" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">About</Link>
              <Link href="/contact" className="px-3 py-2 text-sm text-zinc-400 hover:text-white">Contact</Link>
            </nav>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 pb-24">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-white mb-2">Cara Shop</h1>
          <p className="text-zinc-400 text-sm">
            Cara tote bags featuring art from Katsuya Terada, Wayne Barlowe, Jeff Simpson, Tobias Kwan, Jingna Zhang, Beatrice Blue, Entei Ryu, Jing Liang, and Weilin Zhang.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              data-testid={`product-${product.id}`}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-800 relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.soldOut && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-zinc-900/90 text-white text-xs">
                      Sold Out
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <Button
                    onClick={() => addToCart(product)}
                    className={`opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 ${
                      product.soldOut ? 'bg-zinc-600 cursor-not-allowed' : 'bg-white text-black hover:bg-zinc-200'
                    }`}
                    disabled={product.soldOut}
                    data-testid={`add-to-cart-${product.id}`}
                  >
                    {product.soldOut ? 'Sold Out' : 'Add to Cart'}
                  </Button>
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-white font-medium text-sm group-hover:text-zinc-300 transition-colors">
                  {product.title}
                </h3>
                <p className="text-zinc-500 text-sm mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur border-t border-zinc-800 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 z-50 animate-in slide-in-from-bottom duration-300">
          <p className="text-center sm:text-left">
            By using this website, you agree to our use of cookies. We use cookies to provide you with a great experience and to help our website run effectively.
          </p>
          <div className="flex gap-2 flex-shrink-0">
            <button 
              onClick={() => setShowCookieBanner(false)}
              className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded hover:bg-zinc-700 transition-colors" 
              data-testid="button-decline-cookies"
            >
              Decline
            </button>
            <button 
              onClick={() => setShowCookieBanner(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" 
              data-testid="button-accept-cookies"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
