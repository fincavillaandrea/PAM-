import React, { useState, useMemo, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Beaker, 
  ShoppingCart, 
  Sliders, 
  Database, 
  TrendingUp, 
  ClipboardList, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Trash2, 
  Download, 
  CheckCircle2, 
  X, 
  Search, 
  ArrowRight, 
  RefreshCw, 
  Server, 
  Info, 
  AlertCircle, 
  Building, 
  CreditCard, 
  Truck, 
  PhoneCall, 
  Layers,
  FileText,
  BadgeAlert,
  SlidersHorizontal,
  Package,
  Calendar,
  Lock,
  Globe,
  Settings,
  Flame,
  Droplet,
  ShieldCheck,
  Check
} from 'lucide-react';

// Types
interface Product {
  id: string;
  name: string;
  chemicalName: string;
  casNumber: string;
  category: 'activos' | 'emulsionantes' | 'conservantes' | 'aceites';
  description: string;
  purity: string;
  solubility: string;
  dosage: string;
  minPurchase: string;
  origin: string;
  grade: string;
  appearance: string;
  presentations: {
    [key: string]: { // key is '0.1', '1', '5', '10'
      price: number;
      available: boolean;
    }
  };
}

interface CartItem {
  product: Product;
  presentation: string; // '0.1' | '1' | '5' | '10'
  quantity: number; // number of packages of this presentation
}

// Mock Products
const PRODUCTS_DATA: Product[] = [
  {
    id: 'acido-hialuronico',
    name: 'Ácido Hialurónico de Bajo Peso Molecular',
    chemicalName: 'Sodium Hyaluronate (LMW)',
    casNumber: '9004-61-9',
    category: 'activos',
    description: 'Polvo hidrolizado de ácido hialurónico de peso molecular extremadamente bajo (50-100 kDa). Penetra profundamente en las capas epidérmicas para retener la humedad celular, rellenar líneas de expresión y estimular la síntesis endógena de colágeno.',
    purity: '99.5%',
    solubility: 'Totalmente soluble en Agua (Hidrosoluble)',
    dosage: '0.1% - 1.0% en formulaciones de sueros y geles acuosos',
    minPurchase: '0.1 kg',
    origin: 'Suiza',
    grade: 'Cosmético USP / Farmacéutico',
    appearance: 'Polvo granular blanco, sin olor',
    presentations: {
      '0.1': { price: 45000, available: true },
      '1': { price: 380000, available: true },
      '5': { price: 1750000, available: true },
      '10': { price: 3200000, available: true }
    }
  },
  {
    id: 'vitamina-c',
    name: 'Vitamina C Pura (Ácido Ascórbico L)',
    chemicalName: 'L-Ascorbic Acid',
    casNumber: '50-81-7',
    category: 'activos',
    description: 'Agente antioxidante por excelencia para fórmulas despigmentantes, rejuvenecedoras y fotoprotectoras. Estimula directamente la síntesis de colágeno y previene el daño por radicales libres inducido por radiación UV.',
    purity: '99.9%',
    solubility: 'Altamente soluble en Agua (Hidrosoluble)',
    dosage: '1.0% - 15.0% (Requiere estabilización de pH < 3.5)',
    minPurchase: '0.1 kg',
    origin: 'Alemania',
    grade: 'Cosmético / Alimentario USP',
    appearance: 'Cristales finos blancos o polvo cristalino',
    presentations: {
      '0.1': { price: 12000, available: true },
      '1': { price: 85000, available: true },
      '5': { price: 390000, available: true },
      '10': { price: 720000, available: true }
    }
  },
  {
    id: 'niacinamida',
    name: 'Niacinamida USP (Vitamina B3)',
    chemicalName: '3-Pyridinecarboxamide',
    casNumber: '98-92-0',
    category: 'activos',
    description: 'Activo multifuncional de alta tolerancia cutánea. Reduce la producción de sebo, minimiza los poros, fortalece la barrera epidérmica y unifica el tono de la piel mitigando la hiperpigmentación.',
    purity: '99.7% (Bajo contenido de ácido nicotínico < 100ppm para evitar rubor)',
    solubility: 'Soluble en Agua y Glicerina',
    dosage: '2.0% - 5.0% (Estable a pH neutro entre 5.0 y 7.0)',
    minPurchase: '0.1 kg',
    origin: 'India',
    grade: 'Cosmético Grado Premium',
    appearance: 'Polvo cristalino blanco o agujas finas',
    presentations: {
      '0.1': { price: 15000, available: true },
      '1': { price: 110000, available: true },
      '5': { price: 480000, available: true },
      '10': { price: 890000, available: true }
    }
  },
  {
    id: 'colageno-marino',
    name: 'Colágeno Marino Hidrolizado',
    chemicalName: 'Hydrolyzed Marine Collagen Protein',
    casNumber: '92113-31-0',
    category: 'activos',
    description: 'Péptidos bioactivos de colágeno de origen marino. Aporta un efecto tensor inmediato, mejora la elasticidad dérmica y proporciona una hidratación superficial excepcional, ideal para cremas antiedad y tratamientos capilares.',
    purity: '98.5%',
    solubility: 'Soluble en fases acuosas tibias',
    dosage: '0.5% - 5.0%',
    minPurchase: '0.1 kg',
    origin: 'Francia',
    grade: 'Cosmético Biodegradable',
    appearance: 'Polvo fino color crema claro, olor neutro',
    presentations: {
      '0.1': { price: 14000, available: true },
      '1': { price: 98000, available: true },
      '5': { price: 450000, available: true },
      '10': { price: 820000, available: true }
    }
  },
  {
    id: 'polisorbato-80',
    name: 'Polisorbato 80 (Tween 80)',
    chemicalName: 'Polyoxyethylene (20) sorbitan monooleate',
    casNumber: '9005-65-6',
    category: 'emulsionantes',
    description: 'Solubilizante y co-emulsionante no iónico de alto HLB (15.0). Indispensable para dispersar aceites esenciales, fragancias y aceites vegetales pesados en bases líquidas acuosas sin enturbiar las mezclas.',
    purity: '99.0%',
    solubility: 'Soluble en Agua, Etanol y Solventes Orgánicos',
    dosage: '1.0% - 10.0% (Relación 1:1 con la fragancia a solubilizar)',
    minPurchase: '1 kg',
    origin: 'Estados Unidos',
    grade: 'Cosmético e Industrial',
    appearance: 'Líquido viscoso color ámbar claro, olor característico',
    presentations: {
      '1': { price: 45000, available: true },
      '5': { price: 195000, available: true },
      '10': { price: 360000, available: true }
    }
  },
  {
    id: 'phenoxyethanol',
    name: 'Phenoxyethanol Grado Cosmético',
    chemicalName: '2-Phenoxyethanol',
    casNumber: '122-99-6',
    category: 'conservantes',
    description: 'Conservante de amplio espectro altamente eficiente contra bacterias Gram-negativas y Gram-positivas. Compatible con un rango de pH extremadamente amplio (3.0 a 10.0) y termoestable hasta 85°C.',
    purity: '99.9%',
    solubility: 'Soluble en Alcoholes, Glicoles, ligeramente soluble en Agua',
    dosage: '0.5% - 1.0% (Suele combinarse con Ethylhexylglycerin)',
    minPurchase: '0.1 kg',
    origin: 'Japón',
    grade: 'Cosmético Libre de Parabenos',
    appearance: 'Líquido oleoso transparente e incoloro',
    presentations: {
      '0.1': { price: 18000, available: true },
      '1': { price: 140000, available: true },
      '5': { price: 620000, available: true },
      '10': { price: 1150000, available: true }
    }
  }
];

function App() {
  // Navigation View
  const [view, setView] = useState<'catalog' | 'shopify' | 'github' | 'cart' | 'checkout' | 'inventory'>('catalog');
  
  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modals for Detail / Tech Sheet
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeTechSheet, setActiveTechSheet] = useState<Product | null>(null);
  
  // Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Interactive Inventory State
  const [inventory, setInventory] = useState<{ [productId: string]: { [presentation: string]: number } }>(() => {
    const initialInv: { [productId: string]: { [presentation: string]: number } } = {};
    PRODUCTS_DATA.forEach(p => {
      initialInv[p.id] = {};
      Object.keys(p.presentations).forEach(pres => {
        // Mock inventory counts: high for 0.1 and 1 kg, moderate for 5, lower for 10
        if (pres === '0.1') initialInv[p.id][pres] = 150;
        else if (pres === '1') initialInv[p.id][pres] = 80;
        else if (pres === '5') initialInv[p.id][pres] = 30;
        else initialInv[p.id][pres] = 15;
      });
    });
    return initialInv;
  });

  // Shopify Connection Mock State
  const [shopifyConfig, setShopifyConfig] = useState({
    storeUrl: 'distribuidora-cosmeticos-b2b.myshopify.com',
    token: 'shpat_9a2b8c7d6e5f4g3h2i1j0k9l8m7n6o5p',
    isConnected: true,
    isSyncing: false,
    syncLogs: [
      { id: '1', time: '19:30:10', type: 'info', msg: 'Estableciendo conexión con Shopify Storefront API...' },
      { id: '2', time: '19:30:12', type: 'success', msg: 'Conexión verificada. Shopify Webhooks registrados correctamente.' },
      { id: '3', time: '19:30:15', type: 'info', msg: 'Catálogo mapeado: 6 productos y 23 variantes de presentación.' }
    ] as { id: string; time: string; type: 'info' | 'success' | 'error'; msg: string }[]
  });

  // GitHub Sync Mock State
  const [githubConfig, setGithubConfig] = useState({
    repo: 'nico-pamplona/distribuidora-cosmetica-b2b',
    branch: 'main',
    isSyncing: false,
    syncLogs: [
      { id: '1', time: '19:25:01', type: 'info', msg: 'Iniciando pipeline de GitHub Actions...' },
      { id: '2', time: '19:25:03', type: 'success', msg: 'Compilación TypeScript exitosa. Linting superado sin advertencias.' },
      { id: '3', time: '19:25:05', type: 'info', msg: 'Desplegando compilación estática a Google Cloud Run CDN...' },
      { id: '4', time: '19:25:07', type: 'success', msg: 'Despliegue completado. URL de producción sincronizada.' }
    ] as { id: string; time: string; type: 'info' | 'success' | 'error'; msg: string }[],
    commits: [
      { sha: '8f7a2d3', author: 'Nico Pamplona', msg: 'feat: add presentation price multiplier & exact packaging rules', date: 'Hace 10 mins' },
      { sha: '3c5f9e1', author: 'Nico Pamplona', msg: 'fix: restrict arbitrary cart kilograms, implement package counting', date: 'Hace 1 hora' },
      { sha: 'b9d1e2a', author: 'Nico Pamplona', msg: 'docs: update hyaluronic acid purity spec sheet & dosage guides', date: 'Ayer' },
    ]
  });

  // B2B Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    companyName: 'Laboratorios Cosméticos del Norte S.A.S.',
    nit: '901.345.678-2',
    contactName: 'Dra. María Camila Restrepo',
    email: 'm.restrepo@labnorte.com',
    phone: '+57 312 456 7890',
    address: 'Zona Industrial de Occidente, Bodega 45',
    city: 'Bogotá D.C.',
    paymentTerms: 'net30', // 'prepayment' | 'net30' | 'contra_entrega'
    deliveryMethod: 'carrier', // 'carrier' | 'pickup'
    notes: 'Requerimos los certificados de análisis (COA) de cada lote adjuntos físicamente en los bultos.',
    isSubmitting: false,
    orderSuccess: false,
    orderId: ''
  });

  // Helper alerts
  const [globalNotification, setGlobalNotification] = useState<{ type: 'success' | 'info' | 'error', msg: string } | null>(null);

  const triggerNotification = (type: 'success' | 'info' | 'error', msg: string) => {
    setGlobalNotification({ type, msg });
    setTimeout(() => {
      setGlobalNotification(null);
    }, 4000);
  };

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.chemicalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.casNumber.includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Pricing Helpers
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Cart Logic
  const addToCart = (product: Product, presentation: string, quantity: number) => {
    // Check stock
    const currentStock = inventory[product.id]?.[presentation] || 0;
    if (currentStock < quantity) {
      triggerNotification('error', `Stock insuficiente para la presentación de ${presentation} kg. Disponible: ${currentStock} unidades.`);
      return;
    }

    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.presentation === presentation);
      if (existingIdx > -1) {
        const newQty = prev[existingIdx].quantity + quantity;
        if (newQty > currentStock) {
          triggerNotification('error', `No puedes superar el stock de ${currentStock} bultos para esta presentación.`);
          return prev;
        }
        const updated = [...prev];
        updated[existingIdx].quantity = newQty;
        triggerNotification('success', `Se agregaron ${quantity} bultos de ${product.name} (${presentation} kg) al carrito.`);
        return updated;
      } else {
        triggerNotification('success', `Se agregó ${product.name} (${presentation} kg) al carrito.`);
        return [...prev, { product, presentation, quantity }];
      }
    });
  };

  const updateCartItemQty = (productId: string, presentation: string, increment: boolean) => {
    const currentStock = inventory[productId]?.[presentation] || 0;
    
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId && item.presentation === presentation) {
          const newQty = increment ? item.quantity + 1 : item.quantity - 1;
          if (newQty <= 0) return null;
          if (newQty > currentStock) {
            triggerNotification('error', `Límite de stock alcanzado (${currentStock} bultos de ${presentation} kg).`);
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const removeFromCart = (productId: string, presentation: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.presentation === presentation)));
    triggerNotification('info', 'Presentación eliminada del carrito.');
  };

  // Weight and price math
  const cartTotals = useMemo(() => {
    let rawTotalWeight = 0; // in kg
    let rawSubtotal = 0; // in COP
    
    cart.forEach(item => {
      const weightPerUnit = parseFloat(item.presentation);
      const itemWeight = weightPerUnit * item.quantity;
      const itemPrice = item.product.presentations[item.presentation].price * item.quantity;
      
      rawTotalWeight += itemWeight;
      rawSubtotal += itemPrice;
    });

    // B2B Wholesale Tier Discounts
    // Under 50kg: no extra discount
    // 50kg - 199kg: 5% discount
    // 200kg+: 10% discount
    let discountPct = 0;
    if (rawTotalWeight >= 200) {
      discountPct = 10;
    } else if (rawTotalWeight >= 50) {
      discountPct = 5;
    }

    const discountAmount = Math.round(rawSubtotal * (discountPct / 100));
    const subtotalWithDiscount = rawSubtotal - discountAmount;
    
    // B2B IVA (Value Added Tax in Colombia is 19%)
    const ivaAmount = Math.round(subtotalWithDiscount * 0.19);
    const finalTotal = subtotalWithDiscount + ivaAmount;

    return {
      weight: parseFloat(rawTotalWeight.toFixed(2)),
      subtotal: rawSubtotal,
      discountPct,
      discountAmount,
      iva: ivaAmount,
      total: finalTotal
    };
  }, [cart]);

  // Shopify Simulated Trigger
  const handleShopifySync = () => {
    setShopifyConfig(prev => ({ ...prev, isSyncing: true }));
    triggerNotification('info', 'Sincronizando catálogo de productos y stock actual con Shopify...');
    
    setTimeout(() => {
      setShopifyConfig(prev => {
        const now = new Date().toLocaleTimeString();
        const newLogs = [
          ...prev.syncLogs,
          { id: Date.now().toString() + 'a', time: now, type: 'info' as const, msg: 'Iniciando PUT masivo de variantes de stock a Shopify API...' },
          { id: Date.now().toString() + 'b', time: now, type: 'success' as const, msg: `Sincronización de catálogo exitosa. 6 productos actualizados.` }
        ];
        return { ...prev, isSyncing: false, syncLogs: newLogs };
      });
      triggerNotification('success', 'Catálogo y variantes de peso sincronizadas en Shopify.');
    }, 2500);
  };

  const handleGitHubSync = () => {
    setGithubConfig(prev => ({ ...prev, isSyncing: true }));
    triggerNotification('info', 'Ejecutando Push de cambios de código y configuraciones de presentación...');
    
    setTimeout(() => {
      setGithubConfig(prev => {
        const now = new Date().toLocaleTimeString();
        const newLogs = [
          ...prev.syncLogs,
          { id: Date.now().toString() + 'a', time: now, type: 'info' as const, msg: 'git commit -m "update: sync presentation-packaging pricing limits"' },
          { id: Date.now().toString() + 'b', time: now, type: 'success' as const, msg: 'Push exitoso a branch main. Despliegue de producción iniciado.' }
        ];
        const newCommits = [
          { sha: Math.random().toString(16).substring(2, 9), author: 'Nico Pamplona', msg: 'update: sync presentation-packaging pricing limits', date: 'Hace unos instantes' },
          ...prev.commits
        ];
        return { ...prev, isSyncing: false, syncLogs: newLogs, commits: newCommits };
      });
      triggerNotification('success', 'Cambios confirmados en el repositorio de GitHub.');
    }, 2500);
  };

  // Place order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      triggerNotification('error', 'El carrito está vacío. Agrega insumos antes de realizar el pedido.');
      return;
    }

    setCheckoutForm(prev => ({ ...prev, isSubmitting: true }));
    triggerNotification('info', 'Enviando borrador de pedido B2B a Shopify...');

    setTimeout(() => {
      // Consume Stock in local state
      setInventory(prev => {
        const updated = { ...prev };
        cart.forEach(item => {
          if (updated[item.product.id]?.[item.presentation] !== undefined) {
            updated[item.product.id][item.presentation] = Math.max(0, updated[item.product.id][item.presentation] - item.quantity);
          }
        });
        return updated;
      });

      const orderNum = 'B2B-SHPFY-' + Math.floor(10000 + Math.random() * 90000);
      setCheckoutForm(prev => ({
        ...prev,
        isSubmitting: false,
        orderSuccess: true,
        orderId: orderNum
      }));
      
      triggerNotification('success', `Pedido ${orderNum} creado y sincronizado con éxito.`);
      
      // Clear cart
      // We will keep cart on order success but provide a button to continue shopping & clear
    }, 3000);
  };

  // WhatsApp formatted string
  const getWhatsAppMessage = () => {
    const header = `*NUEVO PEDIDO MAYORISTA B2B - COSMETINGREDIEENTES*\n`;
    const company = `*Empresa:* ${checkoutForm.companyName}\n*NIT:* ${checkoutForm.nit}\n*Contacto:* ${checkoutForm.contactName}\n*Email:* ${checkoutForm.email}\n*Términos:* ${checkoutForm.paymentTerms === 'net30' ? 'Crédito de 30 días (Aprobado)' : 'Pago Anticipado / Transferencia'}\n`;
    let itemsText = `\n*PRODUCTOS ADQUIRIDOS:*\n`;
    cart.forEach(item => {
      itemsText += `- ${item.product.name}\n  Presentación: *${item.presentation} kg*\n  Cantidad: *${item.quantity} bulto(s)*\n  Subtotal: ${formatCurrency(item.product.presentations[item.presentation].price * item.quantity)}\n`;
    });
    const summary = `\n*RESUMEN COMERCIAL:*\n- Peso total: ${cartTotals.weight} kg\n- Descuento volumen: ${formatCurrency(cartTotals.discountAmount)} (${cartTotals.discountPct}%)\n- IVA (19%): ${formatCurrency(cartTotals.iva)}\n- *TOTAL GENERAL*: ${formatCurrency(cartTotals.total)}\n\n*Notas:* ${checkoutForm.notes}`;
    return encodeURIComponent(header + company + itemsText + summary);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      
      {/* Global Toast Notification */}
      {globalNotification && (
        <div className="fixed bottom-6 left-6 z-50 animate-bounce flex items-center gap-3 bg-slate-900 text-white px-5 py-4 rounded-xl shadow-2xl border border-brand-400">
          {globalNotification.type === 'success' && <CheckCircle2 className="text-brand-400 w-6 h-6 shrink-0" />}
          {globalNotification.type === 'info' && <Info className="text-blue-400 w-6 h-6 shrink-0" />}
          {globalNotification.type === 'error' && <AlertCircle className="text-rose-500 w-6 h-6 shrink-0" />}
          <p className="text-sm font-medium">{globalNotification.msg}</p>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-950 text-white py-2 px-6 text-xs font-semibold flex flex-col sm:flex-row justify-between items-center border-b border-brand-900 gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-brand-500 text-slate-950 text-[10px] px-2 py-0.5 rounded-full font-bold">B2B MAYORISTA</span>
          <span>Descuentos de hasta el 10% por volumen de bultos superior a 50 kg.</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Servicio al Cliente: +57 300 123 4567</span>
          <span className="text-brand-400 flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-400 animate-ping"></span> 
            Conectado a Shopify & GitHub
          </span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 bg-white border-b border-slate-200 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('catalog')}>
            <div className="w-11 h-11 bg-gradient-to-tr from-brand-600 to-brand-400 rounded-xl flex items-center justify-center shadow-md">
              <Beaker className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-950 tracking-tight heading-font">
                COSMET<span className="text-brand-500">INGREDiENTES</span>
              </span>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Distribuidora Química Mayorista</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <button 
              onClick={() => setView('catalog')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${view === 'catalog' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'}`}
            >
              Catálogo B2B
            </button>
            <button 
              onClick={() => setView('inventory')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${view === 'inventory' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'}`}
            >
              <Database className="w-4 h-4" />
              Gestión Stock
            </button>
            <button 
              onClick={() => setView('shopify')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${view === 'shopify' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'}`}
            >
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              Shopify API
            </button>
            <button 
              onClick={() => setView('github')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${view === 'github' ? 'bg-brand-50 text-brand-700 font-bold' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'}`}
            >
              <i className="fa-brands fa-github text-slate-800 text-sm"></i>
              GitHub Sync
            </button>
          </nav>

          {/* Header Action Elements */}
          <div className="flex items-center gap-4">
            {/* View Cart Button */}
            <button 
              onClick={() => setView('cart')}
              className="relative p-3 bg-slate-50 hover:bg-slate-100 text-slate-800 rounded-xl transition-all border border-slate-200 flex items-center gap-2 group"
              id="cart-btn"
            >
              <ShoppingCart className="w-5 h-5 text-slate-700 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold text-slate-800">Mi Pedido</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-500 text-white font-extrabold text-[10px] w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Quick Stats on Weight */}
            {cart.length > 0 && (
              <div className="hidden md:flex flex-col text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Carga Total</span>
                <span className="text-xs font-bold text-slate-800">{cartTotals.weight} kg</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sub Header Navigation for Small Screens */}
      <div className="lg:hidden bg-white border-b border-slate-200 py-2.5 px-4 overflow-x-auto flex gap-2 scrollbar-none">
        <button 
          onClick={() => setView('catalog')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${view === 'catalog' ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          Catálogo B2B
        </button>
        <button 
          onClick={() => setView('inventory')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${view === 'inventory' ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          <Database className="w-3.5 h-3.5" />
          Stock
        </button>
        <button 
          onClick={() => setView('shopify')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${view === 'shopify' ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          Shopify API
        </button>
        <button 
          onClick={() => setView('github')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 ${view === 'github' ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}
        >
          <i className="fa-brands fa-github text-sm"></i>
          GitHub
        </button>
      </div>

      {/* MAIN CONTENT SPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: CATALOG */}
        {view === 'catalog' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Hero Banner Section */}
            <div className="bg-gradient-to-r from-slate-900 via-brand-950 to-slate-900 rounded-3xl text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-500/15 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="max-w-2xl space-y-6 relative z-10">
                <span className="bg-brand-500/20 text-brand-400 border border-brand-500/30 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  Distribución Directa B2B
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight heading-font leading-tight text-white">
                  Materias Primas Cosméticas para Laboratorios
                </h1>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  Ofrecemos activos químicos, emulsionantes y conservantes de alta pureza. Formatos exclusivos por bultos de <strong className="text-white">0.1 kg, 1 kg, 5 kg y 10 kg</strong> para garantizar el control preciso de su formulación comercial.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl">
                    <ShieldCheck className="text-brand-400 w-5 h-5" />
                    <span className="text-xs font-semibold text-slate-100">Certificados COA & Fichas Técnicas</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl">
                    <Truck className="text-brand-400 w-5 h-5" />
                    <span className="text-xs font-semibold text-slate-100">Envíos a Nivel Nacional</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Access Sync Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                    <Globe className="text-green-600 w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tienda Shopify</span>
                    <h3 className="text-sm font-bold text-slate-800">Sincronización de Variante y Stock</h3>
                  </div>
                </div>
                <button 
                  onClick={() => setView('shopify')} 
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-extrabold px-4 py-2.5 rounded-xl transition-all text-slate-700 flex items-center gap-1.5"
                >
                  Configurar
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center">
                    <i className="fa-brands fa-github text-slate-800 text-xl"></i>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Control de Repositorio</span>
                    <h3 className="text-sm font-bold text-slate-800">Github Integration (Deployment API)</h3>
                  </div>
                </div>
                <button 
                  onClick={() => setView('github')} 
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-extrabold px-4 py-2.5 rounded-xl transition-all text-slate-700 flex items-center gap-1.5"
                >
                  Ver Cambios
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Filters Bar & Search */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Search Bar */}
                <div className="relative flex-1 max-w-lg">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Buscar por insumo, fórmula CAS o soluble..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all text-slate-900"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Categories Tab Selectors */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                  <SlidersHorizontal className="text-slate-400 w-4 h-4 shrink-0 hidden md:inline" />
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: 'activos', label: 'Activos Cosméticos' },
                    { id: 'emulsionantes', label: 'Emulsionantes / Tensoactivos' },
                    { id: 'conservantes', label: 'Conservantes' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${selectedCategory === tab.id ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Catalog Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-slate-200">
                <BadgeAlert className="text-slate-300 w-16 h-16 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800">No se encontraron insumos</h3>
                <p className="text-slate-500 max-w-md mx-auto mt-2">Intente buscando términos alternativos como "Hialurónico", "CAS" o limpie los filtros de categorías.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="mt-6 bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold px-6 py-3 rounded-xl transition-all"
                >
                  Restablecer Catálogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => {
                  
                  // Extract dynamic available presentations
                  const availablePresList = Object.keys(product.presentations);

                  return (
                    <div 
                      key={product.id} 
                      className="bg-white border border-slate-200 rounded-3xl shadow-xs hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col group overflow-hidden relative"
                    >
                      {/* Product Top Image & Category Icon */}
                      <div className="p-6 pb-0 relative">
                        <div className="flex justify-between items-start">
                          <span className="bg-slate-100 text-slate-700 font-bold text-[10px] uppercase px-3 py-1 rounded-full">
                            {product.category === 'activos' && '🧪 Activo'}
                            {product.category === 'emulsionantes' && '🧴 Emulsionante'}
                            {product.category === 'conservantes' && '🛡️ Conservante'}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">CAS: {product.casNumber}</span>
                        </div>
                      </div>

                      {/* Info body */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <h3 className="text-lg font-extrabold text-slate-950 tracking-tight group-hover:text-brand-600 transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 italic mt-0.5">{product.chemicalName}</p>
                          <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">{product.description}</p>
                        </div>

                        {/* Specs badges */}
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs space-y-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-semibold">Pureza:</span>
                            <span className="font-extrabold text-slate-800">{product.purity}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-semibold">Solubilidad:</span>
                            <span className="font-extrabold text-slate-800 truncate max-w-[180px]">{product.solubility}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-semibold">Dosificación:</span>
                            <span className="font-extrabold text-slate-800 truncate max-w-[180px]">{product.dosage}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-semibold">Compra Mínima:</span>
                            <span className="font-bold text-brand-600">{product.minPurchase}</span>
                          </div>
                        </div>

                        {/* Presentation pricing tag summary */}
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Precios Mayoristas (Presentaciones):</p>
                          <div className="grid grid-cols-2 gap-1.5">
                            {availablePresList.map(pres => {
                              const details = product.presentations[pres];
                              const isStocked = (inventory[product.id]?.[pres] || 0) > 0;
                              return (
                                <div key={pres} className="bg-slate-100/60 p-2 rounded-xl text-left border border-slate-200/50 flex justify-between items-center">
                                  <div>
                                    <span className="text-[10px] font-bold text-slate-800">{pres} kg</span>
                                    <p className="text-[10px] font-extrabold text-slate-500 mt-0.5">{formatCurrency(details.price)}</p>
                                  </div>
                                  {!isStocked && (
                                    <span className="text-[8px] bg-rose-50 text-rose-600 font-black px-1.5 py-0.5 rounded-full uppercase">Agotado</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          {/* Ficha técnica button */}
                          <button 
                            onClick={() => setActiveTechSheet(product)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-3 px-2 rounded-xl transition-all text-slate-700 flex items-center justify-center gap-1.5"
                          >
                            <FileText className="w-4 h-4 text-slate-500" />
                            Ficha Técnica
                          </button>
                          
                          {/* Buy/Select Button */}
                          <button 
                            onClick={() => setActiveProduct(product)}
                            className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold py-3 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Seleccionar
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* MODAL 1: PRODUCT SELECTION & ADD TO CART */}
        {activeProduct && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <button 
                onClick={() => setActiveProduct(null)} 
                className="absolute right-5 top-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="bg-brand-50 text-brand-700 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                    Sabor / Pureza: {activeProduct.purity}
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-2 heading-font">
                    Adicionar Presentación B2B
                  </h2>
                  <p className="text-sm font-semibold text-slate-700 mt-1">{activeProduct.name}</p>
                  <p className="text-xs text-slate-400 italic font-mono mt-0.5">{activeProduct.chemicalName} • CAS {activeProduct.casNumber}</p>
                </div>

                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-800 flex gap-2.5">
                  <Info className="w-5 h-5 shrink-0 text-amber-600" />
                  <p>
                    <strong>Regla Mayorista:</strong> De acuerdo con el reglamento del canal de distribución B2B, no se despachan gramos sueltos o kilos libres arbitrarios. Elija una de las siguientes presentaciones fijas en bultos. Aumente la cantidad de bultos con los controles.
                  </p>
                </div>

                {/* Presentation Card Selectors */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Presentaciones Disponibles:</p>
                  
                  {Object.keys(activeProduct.presentations).map(pres => {
                    const price = activeProduct.presentations[pres].price;
                    const stock = inventory[activeProduct.id]?.[pres] || 0;
                    const isAvailable = stock > 0;
                    
                    // Simple local state counter of bultos per presentation inside the modal
                    // To keep things functional, we support direct instant buy click per presentation card
                    return (
                      <div 
                        key={pres}
                        className={`border p-4 rounded-2xl flex justify-between items-center transition-all ${isAvailable ? 'border-slate-200 bg-white hover:border-brand-500' : 'bg-slate-50 border-slate-200 opacity-60'}`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 text-base">{pres} kg</span>
                            <span className="text-xs font-medium text-slate-500">({formatCurrency(price / parseFloat(pres))}/kg)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-800">{formatCurrency(price)} por bulto</span>
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${stock > 10 ? 'bg-green-50 text-green-700' : stock > 0 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                              {stock > 0 ? `Stock: ${stock} bultos` : 'Agotado'}
                            </span>
                          </div>
                        </div>

                        {isAvailable ? (
                          <div className="flex items-center gap-2">
                            {/* Instantly buy 1 package of this presentation */}
                            <button
                              onClick={() => {
                                addToCart(activeProduct, pres, 1);
                                setActiveProduct(null);
                              }}
                              className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1"
                            >
                              <Plus className="w-4 h-4" />
                              Agregar 1 Bulto
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-rose-600">No Disponible</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-slate-100 pt-4 flex gap-3">
                  <button 
                    onClick={() => {
                      setActiveTechSheet(activeProduct);
                    }}
                    className="flex-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-3.5 rounded-xl text-slate-700 flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-slate-500" />
                    Ficha Técnica
                  </button>
                  <button 
                    onClick={() => setActiveProduct(null)}
                    className="flex-1 bg-slate-900 hover:bg-slate-850 text-white text-xs font-extrabold py-3.5 rounded-xl transition-all"
                  >
                    Volver al Catálogo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: DETAILED TECHNICAL SHEET (FICHA TÉCNICA) */}
        {activeTechSheet && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <button 
                onClick={() => setActiveTechSheet(null)} 
                className="absolute right-5 top-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {/* PDF Document Structure mockup */}
              <div className="space-y-6">
                
                {/* Header of document */}
                <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-brand-600 tracking-wider uppercase">COSMETINGREDIEENTES LTDA</span>
                    <h2 className="text-xl font-extrabold text-slate-900 uppercase tracking-tight heading-font">
                      Ficha de Especificación Técnica
                    </h2>
                    <p className="text-xs text-slate-400">Control de Calidad Analítica • Grado Cosmético Certificado</p>
                  </div>
                  <div className="text-right text-[10px] text-slate-500 font-mono">
                    <p>DOC ID: FT-{activeTechSheet.casNumber}</p>
                    <p>REVISIÓN: 04 (2026)</p>
                  </div>
                </div>

                {/* Subtitle */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <h3 className="text-md font-bold text-slate-800">{activeTechSheet.name}</h3>
                  <p className="text-xs text-slate-500 italic mt-0.5">Denominación INCI: {activeTechSheet.chemicalName}</p>
                </div>

                {/* Specification Table */}
                <div className="space-y-3">
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Especificaciones Químicas & Físicas:</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2">
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">CAS Registry:</span>
                        <span className="font-bold text-slate-900 font-mono">{activeTechSheet.casNumber}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Origen de Manufactura:</span>
                        <span className="font-bold text-slate-900">{activeTechSheet.origin}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Grado de Pureza:</span>
                        <span className="font-extrabold text-brand-600">{activeTechSheet.purity}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Apariencia Física:</span>
                        <span className="font-bold text-slate-900">{activeTechSheet.appearance}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Clasificación USP:</span>
                        <span className="font-bold text-slate-900">{activeTechSheet.grade}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Solubilidad Analítica:</span>
                        <span className="font-bold text-slate-900">{activeTechSheet.solubility}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Dosificación Sugerida:</span>
                        <span className="font-extrabold text-slate-900">{activeTechSheet.dosage}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-100">
                        <span className="text-slate-500 font-medium">Aditivo de Conservación:</span>
                        <span className="font-bold text-slate-900">Libre de parabenos</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Microbiological Specs */}
                <div className="text-xs space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="font-extrabold text-slate-700 uppercase tracking-wider text-[10px]">Límites Microbiológicos Comunes:</p>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 font-mono text-[11px]">
                    <li>Recuento total de placas bacterianas aéreas: &lt; 100 ufc/g</li>
                    <li>Mohos y levaduras totales combinados: &lt; 10 ufc/g</li>
                    <li>Metales pesados combinados (Pb, As, Hg): &lt; 10 ppm</li>
                    <li>E. Coli, Pseudomonas aeruginosa, Staphylococcus aureus: Ausente</li>
                  </ul>
                </div>

                {/* Additional Information */}
                <div className="text-xs text-slate-500 leading-relaxed space-y-2">
                  <p>
                    <strong>Indicaciones de Almacenamiento:</strong> Conservar herméticamente cerrado en sus contenedores originales, protegido de la humedad ambiental, la luz solar directa y calor extremo (&lt; 25°C). 
                  </p>
                  <p>
                    <strong>Garantía de Sincronización Shopify:</strong> Al sincronizar este producto, los datos de CAS y pureza se inyectan automáticamente en la metaficha del producto de su Shopify Store para que los compradores en su canal final tengan acceso inmediato a la información de laboratorio.
                  </p>
                </div>

                {/* Footer Buttons of Sheet */}
                <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => {
                      triggerNotification('success', 'Descargando ficha técnica PDF (Simulado).');
                    }}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Descargar Ficha PDF
                  </button>
                  <button 
                    onClick={() => {
                      setActiveProduct(activeTechSheet);
                      setActiveTechSheet(null);
                    }}
                    className="flex-1 bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Cotizar Presentaciones
                  </button>
                  <button 
                    onClick={() => setActiveTechSheet(null)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold py-3 rounded-xl"
                  >
                    Cerrar Ficha
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: INVENTORY STOCK MANAGEMENT */}
        {view === 'inventory' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight heading-font">
                    Gestor de Inventario de Presentaciones
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Defina los niveles de stock disponibles para cada variante en bultos. Los cambios se reflejarán inmediatamente en el catálogo.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setInventory(prev => {
                        const updated = { ...prev };
                        PRODUCTS_DATA.forEach(p => {
                          updated[p.id] = {};
                          Object.keys(p.presentations).forEach(pres => {
                            updated[p.id][pres] = 100;
                          });
                        });
                        return updated;
                      });
                      triggerNotification('success', 'Niveles de stock restablecidos a 100 bultos en cada presentación.');
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold px-4 py-2.5 rounded-xl transition-all"
                  >
                    Restablecer Todo a 100
                  </button>
                  <button 
                    onClick={() => {
                      setInventory(prev => {
                        const updated = { ...prev };
                        PRODUCTS_DATA.forEach(p => {
                          updated[p.id] = {};
                          Object.keys(p.presentations).forEach(pres => {
                            updated[p.id][pres] = 0;
                          });
                        });
                        return updated;
                      });
                      triggerNotification('info', 'Simulación de stock agotado activada.');
                    }}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold px-4 py-2.5 rounded-xl transition-all"
                  >
                    Agotar Todo (Simular)
                  </button>
                </div>
              </div>

              {/* Table of Inventory */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200">
                        <th className="p-4">Insumo Cosmético</th>
                        <th className="p-4 text-center">Bulto 0.1 kg (100g)</th>
                        <th className="p-4 text-center">Bulto 1 kg</th>
                        <th className="p-4 text-center">Bulto 5 kg</th>
                        <th className="p-4 text-center">Bulto 10 kg</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {PRODUCTS_DATA.map(product => {
                        const is01Active = product.presentations['0.1'] !== undefined;
                        const is1Active = product.presentations['1'] !== undefined;
                        const is5Active = product.presentations['5'] !== undefined;
                        const is10Active = product.presentations['10'] !== undefined;

                        return (
                          <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4">
                              <span className="font-extrabold text-slate-900 block">{product.name}</span>
                              <span className="text-[10px] text-slate-400 font-mono">CAS: {product.casNumber}</span>
                            </td>

                            {/* 0.1 kg */}
                            <td className="p-4 text-center">
                              {is01Active ? (
                                <div className="flex items-center justify-center gap-2">
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '0.1': Math.max(0, (prev[product.id]['0.1'] || 0) - 5)
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    -5
                                  </button>
                                  <span className={`w-12 text-center font-extrabold ${inventory[product.id]['0.1'] === 0 ? 'text-rose-600 bg-rose-50 px-1 py-0.5 rounded-md' : 'text-slate-800'}`}>
                                    {inventory[product.id]['0.1']}
                                  </span>
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '0.1': (prev[product.id]['0.1'] || 0) + 5
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    +5
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-300 font-bold italic">No disponible</span>
                              )}
                            </td>

                            {/* 1 kg */}
                            <td className="p-4 text-center">
                              {is1Active ? (
                                <div className="flex items-center justify-center gap-2">
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '1': Math.max(0, (prev[product.id]['1'] || 0) - 5)
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    -5
                                  </button>
                                  <span className={`w-12 text-center font-extrabold ${inventory[product.id]['1'] === 0 ? 'text-rose-600 bg-rose-50 px-1 py-0.5 rounded-md' : 'text-slate-800'}`}>
                                    {inventory[product.id]['1']}
                                  </span>
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '1': (prev[product.id]['1'] || 0) + 5
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    +5
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-300 font-bold italic">No disponible</span>
                              )}
                            </td>

                            {/* 5 kg */}
                            <td className="p-4 text-center">
                              {is5Active ? (
                                <div className="flex items-center justify-center gap-2">
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '5': Math.max(0, (prev[product.id]['5'] || 0) - 5)
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    -5
                                  </button>
                                  <span className={`w-12 text-center font-extrabold ${inventory[product.id]['5'] === 0 ? 'text-rose-600 bg-rose-50 px-1 py-0.5 rounded-md' : 'text-slate-800'}`}>
                                    {inventory[product.id]['5']}
                                  </span>
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '5': (prev[product.id]['5'] || 0) + 5
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    +5
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-300 font-bold italic">No disponible</span>
                              )}
                            </td>

                            {/* 10 kg */}
                            <td className="p-4 text-center">
                              {is10Active ? (
                                <div className="flex items-center justify-center gap-2">
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '10': Math.max(0, (prev[product.id]['10'] || 0) - 5)
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    -5
                                  </button>
                                  <span className={`w-12 text-center font-extrabold ${inventory[product.id]['10'] === 0 ? 'text-rose-600 bg-rose-50 px-1 py-0.5 rounded-md' : 'text-slate-800'}`}>
                                    {inventory[product.id]['10']}
                                  </span>
                                  <button 
                                    onClick={() => {
                                      setInventory(prev => ({
                                        ...prev,
                                        [product.id]: {
                                          ...prev[product.id],
                                          '10': (prev[product.id]['10'] || 0) + 5
                                        }
                                      }));
                                    }}
                                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500"
                                  >
                                    +5
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-300 font-bold italic">No disponible</span>
                              )}
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Notice info */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Sincronización Automática con Shopify:</strong> Al alterar cualquier valor de stock aquí, si tiene configurada su tienda Shopify, nuestro webhook transmite de manera automática la actualización de stock de variantes para evitar que ocurra over-selling en sus canales digitales de ventas.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 3: SHOPIFY INTEGRATION */}
        {view === 'shopify' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight heading-font">
                      Conector Shopify Admin API
                    </h2>
                    <span className="bg-green-50 text-green-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Activo
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Gestione la sincronización automática de variantes de peso cosmético (0.1, 1, 5 y 10 kg) con su backend comercial.
                  </p>
                </div>
                <button 
                  onClick={handleShopifySync}
                  disabled={shopifyConfig.isSyncing}
                  className="bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold px-5 py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${shopifyConfig.isSyncing ? 'animate-spin' : ''}`} />
                  {shopifyConfig.isSyncing ? 'Sincronizando...' : 'Ejecutar Sincronización Manual'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Credentials block */}
                <div className="lg:col-span-1 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Credenciales de API Shopify:</h3>
                  
                  <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-1">Store URL de Shopify:</label>
                      <input 
                        type="text" 
                        value={shopifyConfig.storeUrl}
                        onChange={(e) => setShopifyConfig({ ...shopifyConfig, storeUrl: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-1">Admin Access Token (API):</label>
                      <div className="relative">
                        <input 
                          type="password" 
                          value={shopifyConfig.token}
                          readOnly
                          className="w-full bg-white border border-slate-200 rounded-xl pl-3 pr-8 py-2 text-xs font-mono text-slate-800"
                        />
                        <Lock className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                    <div className="pt-2">
                      <button 
                        onClick={() => {
                          triggerNotification('success', 'Configuración de Shopify API actualizada localmente.');
                        }}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold py-2.5 rounded-xl transition-all"
                      >
                        Guardar Ajustes API
                      </button>
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-[11px] text-amber-800 space-y-1.5">
                    <p className="font-bold">¿Cómo funciona la compatibilidad Shopify?</p>
                    <p>Nuestra plataforma crea de forma automática las variantes de peso correspondientes en Shopify de acuerdo con las cuatro presentaciones mayoristas definidas. No requiere crear productos por duplicado.</p>
                  </div>
                </div>

                {/* Log Terminal Block */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Historial de Sincronización (Live Webhook Logs):</h3>
                  
                  <div className="bg-slate-900 rounded-2xl p-5 font-mono text-xs text-slate-300 min-h-[250px] shadow-inner flex flex-col justify-between border border-slate-850">
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      <div className="text-brand-400 text-[10px] pb-1 border-b border-slate-800">
                        === WEBHOOK MONITOR INICIADO ===
                      </div>
                      {shopifyConfig.syncLogs.map(log => (
                        <div key={log.id} className="flex gap-2">
                          <span className="text-slate-500">[{log.time}]</span>
                          <span className={log.type === 'success' ? 'text-green-400 font-bold' : log.type === 'error' ? 'text-rose-500 font-bold' : 'text-blue-300'}>
                            {log.type === 'success' ? '✔' : log.type === 'error' ? '✖' : 'ℹ'}
                          </span>
                          <span className="text-slate-200">{log.msg}</span>
                        </div>
                      ))}
                      {shopifyConfig.isSyncing && (
                        <div className="text-brand-400 animate-pulse">
                          &gt; Sincronizando catálogo... enviando payload de variaciones...
                        </div>
                      )}
                    </div>
                    <div className="pt-4 text-[10px] text-slate-500 border-t border-slate-800 flex justify-between items-center">
                      <span>Log monitor de eventos de webhook</span>
                      <button 
                        onClick={() => {
                          setShopifyConfig(prev => ({ ...prev, syncLogs: [] }));
                          triggerNotification('info', 'Monitor de logs borrado.');
                        }}
                        className="text-slate-400 hover:text-white"
                      >
                        Limpiar Terminal
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* VIEW 4: GITHUB INTEGRATION */}
        {view === 'github' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight heading-font">
                      Integración de Repositorio GitHub
                    </h2>
                    <span className="bg-slate-100 text-slate-800 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-slate-200">
                      <i className="fa-brands fa-github"></i> main
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Verifique el pipeline de compilación automatizado y despliegue del código de su portal e-commerce B2B.
                  </p>
                </div>
                <button 
                  onClick={handleGitHubSync}
                  disabled={githubConfig.isSyncing}
                  className="bg-slate-900 hover:bg-slate-850 text-white text-xs font-extrabold px-5 py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${githubConfig.isSyncing ? 'animate-spin' : ''}`} />
                  {githubConfig.isSyncing ? 'Confirmando cambios...' : 'Confirmar Cambios (git commit)'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Repo settings */}
                <div className="lg:col-span-1 space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ajustes del Repositorio:</h3>
                  
                  <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-1">Nombre de Repositorio:</label>
                      <input 
                        type="text" 
                        value={githubConfig.repo}
                        onChange={(e) => setGithubConfig({ ...githubConfig, repo: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-1">Rama Principal (Sync):</label>
                      <input 
                        type="text" 
                        value={githubConfig.branch}
                        onChange={(e) => setGithubConfig({ ...githubConfig, branch: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono text-slate-800"
                      />
                    </div>
                    <div className="pt-2">
                      <button 
                        onClick={() => {
                          triggerNotification('success', 'Conexión con GitHub autorizada.');
                        }}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold py-2.5 rounded-xl transition-all"
                      >
                        Autorizar OAuth GitHub
                      </button>
                    </div>
                  </div>

                  <div className="bg-brand-50 p-4 rounded-xl border border-brand-200 text-[11px] text-brand-900 space-y-1.5">
                    <p className="font-bold">Mantenimiento de Código Limpio</p>
                    <p>El código de este portal se encuentra estructurado en React de un solo archivo de estado sólido, optimizado para ser sincronizado con GitHub y desplegado en Google Cloud Run.</p>
                  </div>
                </div>

                {/* Commit History & Build Logs */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Commits */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Historial de Commits denico-pamplona:</h3>
                    
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
                      {githubConfig.commits.map(commit => (
                        <div key={commit.sha} className="p-4 flex justify-between items-center text-xs">
                          <div className="space-y-0.5">
                            <span className="font-extrabold text-slate-900 block">{commit.msg}</span>
                            <span className="text-slate-400">Por {commit.author} • {commit.date}</span>
                          </div>
                          <span className="bg-slate-100 text-slate-600 font-mono text-[10px] px-2.5 py-1 rounded-md border border-slate-200 font-bold uppercase">
                            {commit.sha}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions logs */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Terminal de GitHub Actions (Vite Build Pipeline):</h3>
                    
                    <div className="bg-slate-900 rounded-2xl p-5 font-mono text-xs text-slate-300 min-h-[150px] shadow-inner border border-slate-850">
                      <div className="space-y-1">
                        {githubConfig.syncLogs.map(log => (
                          <div key={log.id} className="flex gap-2">
                            <span className="text-slate-500">[{log.time}]</span>
                            <span className="text-slate-100">{log.msg}</span>
                          </div>
                        ))}
                        {githubConfig.isSyncing && (
                          <div className="text-amber-400 animate-pulse">
                            &gt; npm run build --compiled --production ...
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* VIEW 5: SHOPPING CART */}
        {view === 'cart' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-brand-500 rounded-xl text-white">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight heading-font">
                  Detalle del Pedido Mayorista B2B
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Los bultos se despachan sellados herméticamente según las especificaciones del lote actual de laboratorio.
                </p>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-xs">
                <ShoppingCart className="text-slate-200 w-20 h-20 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800">Su carrito está vacío</h3>
                <p className="text-slate-500 max-w-sm mx-auto mt-2">Visite el catálogo mayorista y seleccione bultos de Ácido Hialurónico u otros activos para comenzar.</p>
                <button 
                  onClick={() => setView('catalog')}
                  className="mt-6 bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold px-6 py-3 rounded-xl transition-all"
                >
                  Volver al Catálogo B2B
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* List of elements */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">Insumos Cosméticos Seleccionados:</p>
                    
                    <div className="divide-y divide-slate-100">
                      {cart.map(item => {
                        const pricePerUnit = item.product.presentations[item.presentation].price;
                        const itemSubtotal = pricePerUnit * item.quantity;
                        const weightValue = parseFloat(item.presentation) * item.quantity;

                        return (
                          <div key={`${item.product.id}-${item.presentation}`} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            
                            <div className="flex gap-3.5 items-start">
                              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 font-bold shrink-0 text-center min-w-[65px]">
                                <span className="block text-sm text-slate-900 leading-none">{item.presentation}</span>
                                <span className="text-[9px] text-slate-400 leading-none font-sans uppercase">kg</span>
                              </div>
                              <div className="space-y-0.5">
                                <h4 className="text-sm font-extrabold text-slate-950 tracking-tight leading-tight">{item.product.name}</h4>
                                <p className="text-[10px] text-slate-400 italic">{item.product.chemicalName} • CAS {item.product.casNumber}</p>
                                <span className="inline-block bg-slate-100 text-slate-600 font-extrabold text-[9px] px-2 py-0.5 rounded-full mt-1">
                                  Precio Unitario: {formatCurrency(pricePerUnit)}
                                </span>
                              </div>
                            </div>

                            {/* Arrow adjustment count - Strictly package based */}
                            <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 pt-2.5 sm:pt-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-400 sm:hidden">Bultos:</span>
                                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl p-1">
                                  {/* Decrease */}
                                  <button 
                                    onClick={() => updateCartItemQty(item.product.id, item.presentation, false)}
                                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all shadow-xs"
                                    title="Disminuir bulto"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  
                                  {/* Package count label */}
                                  <span className="w-10 text-center font-extrabold text-slate-900 text-xs">
                                    {item.quantity}
                                  </span>

                                  {/* Increase */}
                                  <button 
                                    onClick={() => updateCartItemQty(item.product.id, item.presentation, true)}
                                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all shadow-xs"
                                    title="Aumentar bulto"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider text-[9px]">Subtotal ({weightValue} kg)</span>
                                <span className="font-extrabold text-slate-900 text-sm">{formatCurrency(itemSubtotal)}</span>
                              </div>

                              <button 
                                onClick={() => removeFromCart(item.product.id, item.presentation)}
                                className="p-2 text-slate-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-all shrink-0"
                                title="Eliminar del pedido"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pricing transparency rules card */}
                  <div className="bg-brand-50 rounded-2xl p-5 border border-brand-200 text-xs text-brand-900 space-y-2">
                    <p className="font-extrabold">Políticas de Empaque B2B:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Cada presentación se embala de forma independiente en contenedores certificados COA de alta seguridad.</li>
                      <li>No fraccionamos bultos después de sellados en fábrica para no adulterar el análisis microbiológico.</li>
                      <li>Descuentos aplicados de manera automática en el bloque comercial de la derecha de acuerdo al tonelaje total de la orden.</li>
                    </ul>
                  </div>
                </div>

                {/* Pricing Summary Sidepanel */}
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 border-b border-slate-100">Resumen Comercial:</h3>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Bultos Totales:</span>
                        <span className="font-extrabold text-slate-900">
                          {cart.reduce((sum, item) => sum + item.quantity, 0)} unidades
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Peso Total de la Carga:</span>
                        <span className="font-extrabold text-slate-900">{cartTotals.weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500 font-medium">Subtotal Insumos (COP):</span>
                        <span className="font-extrabold text-slate-900">{formatCurrency(cartTotals.subtotal)}</span>
                      </div>

                      {/* Tier discount display */}
                      {cartTotals.discountPct > 0 ? (
                        <div className="flex justify-between text-brand-700 bg-brand-50 p-2.5 rounded-xl border border-brand-200/50">
                          <span className="font-bold flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 animate-pulse" />
                            Descuento B2B ({cartTotals.discountPct}%):
                          </span>
                          <span className="font-extrabold">-{formatCurrency(cartTotals.discountAmount)}</span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-500 bg-slate-50 p-2.5 rounded-xl text-center border border-slate-100">
                          Agrega <strong>{parseFloat((50 - cartTotals.weight).toFixed(2))} kg</strong> más para desbloquear 5% de descuento por volumen.
                        </div>
                      )}

                      <div className="flex justify-between border-t border-slate-100 pt-3">
                        <span className="text-slate-500 font-medium">IVA Declarado (19%):</span>
                        <span className="font-extrabold text-slate-900">{formatCurrency(cartTotals.iva)}</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block leading-none">Total General</span>
                        <span className="text-[9px] text-slate-400 italic">Precios con IVA incluido</span>
                      </div>
                      <span className="text-xl font-black text-slate-950 heading-font">{formatCurrency(cartTotals.total)}</span>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button 
                        onClick={() => setView('checkout')}
                        className="w-full bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                      >
                        Continuar a Datos de Facturación
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setView('catalog')}
                        className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold text-xs py-3 rounded-xl transition-all"
                      >
                        Seguir Adicionando Insumos
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* VIEW 6: CHECKOUT FORM & QUOTE */}
        {view === 'checkout' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-slate-900 rounded-xl text-white">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight heading-font">
                  Facturación B2B & Despacho Mayorista
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete los datos fiscales de su laboratorio para la generación de la orden de compra y el certificado analítico.
                </p>
              </div>
            </div>

            {checkoutForm.orderSuccess ? (
              <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200 max-w-2xl mx-auto space-y-6 shadow-xl">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 heading-font">¡Pedido Registrado con Éxito!</h3>
                  <p className="text-sm font-bold text-brand-600 mt-1 font-mono">ID de Referencia: {checkoutForm.orderId}</p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-3">
                    Hemos inyectado este borrador de pedido B2B a su Shopify Admin API de manera satisfactoria. La orden se encuentra guardada bajo el estado <strong className="text-slate-800">"Pendiente de Pago"</strong> en su panel de Shopify.
                  </p>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-xs text-slate-700 text-left space-y-3">
                  <p className="font-extrabold border-b border-slate-200 pb-2">Resumen de Entrega:</p>
                  <div>
                    <span className="text-slate-400 block font-semibold">Empresa / Razón Social:</span>
                    <span className="font-extrabold text-slate-900">{checkoutForm.companyName} (NIT {checkoutForm.nit})</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Destino de Envío:</span>
                    <span className="font-bold text-slate-900">{checkoutForm.address}, {checkoutForm.city}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-400 block font-semibold">Términos de Pago:</span>
                      <span className="font-bold text-slate-900">
                        {checkoutForm.paymentTerms === 'net30' ? 'Crédito Neto de 30 días' : 'Pago Anticipado / Pre-pago'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-semibold">Total Comercial:</span>
                      <span className="font-extrabold text-brand-600">{formatCurrency(cartTotals.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href={`https://wa.me/573001234567?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-extrabold text-xs py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Enviar Soporte por WhatsApp
                  </a>
                  <button 
                    onClick={() => {
                      setCart([]);
                      setCheckoutForm(prev => ({ ...prev, orderSuccess: false }));
                      setView('catalog');
                    }}
                    className="flex-1 bg-slate-900 hover:bg-slate-850 text-white text-xs font-extrabold py-4 rounded-xl transition-all"
                  >
                    Volver al Catálogo B2B
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Form fields */}
                <form onSubmit={handlePlaceOrder} className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Nombre o Razón Social Comercial *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.companyName}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, companyName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">NIT / RUT Fiscal *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.nit}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, nit: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Contacto de Farmacéutico *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.contactName}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, contactName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Correo Corporativo *</label>
                      <input 
                        type="email" 
                        required
                        value={checkoutForm.email}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Teléfono Móvil *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.phone}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Dirección Física de Planta *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.address}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Ciudad *</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutForm.city}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Términos de Pago Comercial</label>
                      <select 
                        value={checkoutForm.paymentTerms}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, paymentTerms: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900 font-semibold"
                      >
                        <option value="prepayment">Pre-pago (Transferencia Bancaria Bancolombia / PSE)</option>
                        <option value="net30">Crédito de 30 días (Aprobado previamente bajo NIT)</option>
                        <option value="contra_entrega">Pago Contra Entrega (Bogotá Únicamente)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-extrabold text-slate-600 block mb-1">Modalidad de Envío</label>
                      <select 
                        value={checkoutForm.deliveryMethod}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, deliveryMethod: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900 font-semibold"
                      >
                        <option value="carrier">Despacho por Transportadora Nacional (Envia / Servientrega)</option>
                        <option value="pickup">Retiro Directo en Bodega de Distribuidora</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-extrabold text-slate-600 block mb-1">Instrucciones Especiales / Notas de Formulación</label>
                    <textarea 
                      rows={3}
                      value={checkoutForm.notes}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, notes: e.target.value })}
                      placeholder="Indique si requiere lotes específicos o fichas físicas adicionales..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white text-slate-900"
                    ></textarea>
                  </div>

                  <div className="border-t border-slate-100 pt-6 flex justify-between items-center">
                    <button 
                      type="button"
                      onClick={() => setView('cart')}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-6 py-3.5 rounded-xl transition-all"
                    >
                      Atrás al Carrito
                    </button>
                    <button 
                      type="submit"
                      disabled={checkoutForm.isSubmitting}
                      className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs px-8 py-3.5 rounded-xl transition-all flex items-center gap-2 disabled:opacity-50 shadow-md"
                    >
                      {checkoutForm.isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Creando Orden de Compra...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Confirmar Pedido Mayorista
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Right Summary column */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 border-b border-slate-100">Borrador de Factura B2B</h3>
                  
                  <div className="space-y-3 divide-y divide-slate-100">
                    {cart.map(item => (
                      <div key={`${item.product.id}-${item.presentation}`} className="pt-3 text-xs flex justify-between items-start">
                        <div>
                          <span className="font-extrabold text-slate-900 block">{item.product.name}</span>
                          <span className="text-slate-400 block mt-0.5">Presentación: {item.presentation} kg • Cantidad: {item.quantity} bulto(s)</span>
                        </div>
                        <span className="font-extrabold text-slate-900 shrink-0">{formatCurrency(item.product.presentations[item.presentation].price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-200 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Peso Total:</span>
                      <span className="font-extrabold text-slate-800">{cartTotals.weight} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Subtotal Insumos:</span>
                      <span className="font-extrabold text-slate-800">{formatCurrency(cartTotals.subtotal)}</span>
                    </div>
                    {cartTotals.discountPct > 0 && (
                      <div className="flex justify-between text-brand-700 bg-brand-50 p-2 rounded-lg font-bold">
                        <span>Descuento Volumen ({cartTotals.discountPct}%):</span>
                        <span>-{formatCurrency(cartTotals.discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-slate-500">IVA (19%):</span>
                      <span className="font-extrabold text-slate-800">{formatCurrency(cartTotals.iva)}</span>
                    </div>
                    
                    <div className="flex justify-between border-t border-slate-100 pt-3 text-sm">
                      <div>
                        <span className="font-black text-slate-950 block">Total Estimado</span>
                        <span className="text-[10px] text-slate-400 italic font-medium leading-none">Venta Corporativa</span>
                      </div>
                      <span className="text-lg font-black text-slate-950 heading-font">{formatCurrency(cartTotals.total)}</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-[11px] text-slate-500 leading-relaxed space-y-1">
                    <p className="font-bold text-slate-700">Canal Directo de Despacho:</p>
                    <p>Nuestra transportadora cuenta con contenedores refrigerados para activos propensos a termo-degradación. Sus certificados de análisis analítico vendrán dentro del embalaje de la carga.</p>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white mt-16 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <Beaker className="text-slate-950 w-4 h-4" />
              </div>
              <span className="text-md font-extrabold tracking-tight heading-font">
                COSMET<span className="text-brand-500">INGREDiENTES</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Distribuidora mayorista autorizada para laboratorios cosméticos y formuladores magistrales en América Latina.
            </p>
            <p className="text-[11px] text-slate-500">
              © 2026 CosmetIngredientes B2B. Todos los derechos reservados.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-brand-400 uppercase tracking-wider text-[10px]">Líneas de Distribución</h4>
            <ul className="space-y-2 text-slate-300">
              <li className="hover:text-white cursor-pointer" onClick={() => { setSelectedCategory('activos'); setView('catalog'); }}>Activos Hidratantes y Antiedad</li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setSelectedCategory('activos'); setView('catalog'); }}>Vitamina C y Antioxidantes</li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setSelectedCategory('emulsionantes'); setView('catalog'); }}>Solubilizantes y Emulsionantes</li>
              <li className="hover:text-white cursor-pointer" onClick={() => { setSelectedCategory('conservantes'); setView('catalog'); }}>Conservantes libres de parabenos</li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-brand-400 uppercase tracking-wider text-[10px]">Servicios de Sincronización</h4>
            <ul className="space-y-2 text-slate-300">
              <li className="hover:text-white cursor-pointer" onClick={() => setView('shopify')}>Shopify API Connection</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('github')}>GitHub Codebase Sync</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('inventory')}>Dashboard de Stock</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('catalog')}>Certificados de Análisis</li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-brand-400 uppercase tracking-wider text-[10px]">Contacto Corporativo</h4>
            <p className="text-slate-300">
              Planta Central: Zona Industrial Occidente, Bogotá D.C.<br />
              PBX: (601) 789 4560<br />
              Email: corporativo@cosmetingredientesb2b.com
            </p>
            <div className="flex gap-2.5 pt-1">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-lg transition-all text-sm flex items-center justify-center w-8 h-8">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://shopify.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-lg transition-all text-sm flex items-center justify-center w-8 h-8">
                <i className="fa-brands fa-shopify"></i>
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

// Render React root
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
