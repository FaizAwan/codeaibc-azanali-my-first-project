/* seed.js — realistic sample data, loaded only when localStorage is empty.
   All money is PKR. IDs are explicit so references between modules stay valid. */
window.SEED = {
  meta:{ seq:1000 },
  sellers:[
    {id:1,name:"Karachi Kitchens",email:"hello@karachikitchens.pk",phone:"021-3456-7890",city:"Karachi",status:"Active",joinedAt:"2024-08-12"},
    {id:2,name:"Lahore Looms",email:"sales@lahorelooms.pk",phone:"042-3567-8901",city:"Lahore",status:"Active",joinedAt:"2024-09-03"},
    {id:3,name:"Islamabad Gadgets",email:"info@isbgadgets.pk",phone:"051-2345-678",city:"Islamabad",status:"Active",joinedAt:"2024-10-21"},
    {id:4,name:"Peshawar Crafts",email:"crafts@peshawar.pk",phone:"091-9876-543",city:"Peshawar",status:"Pending",joinedAt:"2025-01-05"}
  ],
  sellerVerifications:[
    {id:1,sellerId:1,documentType:"CNIC",documentNo:"42101-1234567-1",status:"Approved",verifiedAt:"2024-08-14",notes:""},
    {id:2,sellerId:2,documentType:"CNIC",documentNo:"35202-7654321-9",status:"Approved",verifiedAt:"2024-09-05",notes:""},
    {id:3,sellerId:3,documentType:"Business NTN",documentNo:"NTN-7788123",status:"Approved",verifiedAt:"2024-10-22",notes:""},
    {id:4,sellerId:4,documentType:"CNIC",documentNo:"17301-2223334-5",status:"Pending",verifiedAt:"",notes:"Waiting for clear photo of document"}
  ],
  shops:[
    {id:1,sellerId:1,name:"Karachi Kitchens Official",slug:"karachi-kitchens",description:"Home and kitchen tools from Karachi.",status:"Active",rating:4.6},
    {id:2,sellerId:2,name:"Lahore Looms Textiles",slug:"lahore-looms",description:"Bedsheets and lawn fabric.",status:"Active",rating:4.8},
    {id:3,sellerId:3,name:"ISB Gadget Store",slug:"isb-gadgets",description:"Audio and wearables.",status:"Active",rating:4.3},
    {id:4,sellerId:4,name:"Peshawar Crafts Bazaar",slug:"peshawar-crafts",description:"Handmade goods.",status:"Active",rating:4.1}
  ],
  categories:[
    {id:1,name:"Electronics",description:"Audio, wearables and accessories"},
    {id:2,name:"Home & Kitchen",description:"Cookware and bedding"},
    {id:3,name:"Fashion",description:"Clothing and footwear"},
    {id:4,name:"Beauty",description:"Skincare and cosmetics"},
    {id:5,name:"Sports",description:"Fitness and outdoor"}
  ],
  brands:[
    {id:1,name:"Aurora",country:"Pakistan"},
    {id:2,name:"HomeGlow",country:"Pakistan"},
    {id:3,name:"UrbanThread",country:"Pakistan"},
    {id:4,name:"GlowNest",country:"Pakistan"},
    {id:5,name:"TrailMax",country:"Pakistan"}
  ],
  products:[
    {id:1,name:"Wireless Earbuds Pro",sellerId:3,categoryId:1,brandId:1,price:8499,status:"Active",description:"Bluetooth 5.3 earbuds with charging case."},
    {id:2,name:"Smart Watch Fit",sellerId:3,categoryId:1,brandId:1,price:12999,status:"Active",description:"Heart-rate and step tracking watch."},
    {id:3,name:"Non-stick Wok 28cm",sellerId:2,categoryId:2,brandId:2,price:5450,status:"Active",description:"Granite-coated wok with glass lid."},
    {id:4,name:"Cotton Bedsheet Set",sellerId:2,categoryId:2,brandId:2,price:7200,status:"Active",description:"3-piece king size bedsheet set."},
    {id:5,name:"Lawn Shirt Unstitched",sellerId:1,categoryId:3,brandId:3,price:3990,status:"Active",description:"3-piece unstitched lawn suit."},
    {id:6,name:"Leather Chappal",sellerId:1,categoryId:3,brandId:3,price:4750,status:"Active",description:"Hand-stitched pure leather chappal."},
    {id:7,name:"Vitamin C Serum",sellerId:4,categoryId:4,brandId:4,price:2350,status:"Active",description:"30ml brightening serum."},
    {id:8,name:"Trekking Backpack 40L",sellerId:4,categoryId:5,brandId:5,price:9800,status:"Draft",description:"Water-resistant 40 litre backpack."}
  ],
  variants:[
    {id:1,productId:1,name:"White / One size",sku:"AUR-EBP-WHT",price:8499},
    {id:2,productId:1,name:"Black / One size",sku:"AUR-EBP-BLK",price:8499},
    {id:3,productId:2,name:"42mm Black",sku:"AUR-SWF-42",price:12999},
    {id:4,productId:2,name:"46mm Black",sku:"AUR-SWF-46",price:13999},
    {id:5,productId:3,name:"Red",sku:"HGW-WOK-28R",price:5450},
    {id:6,productId:4,name:"Queen / Blue",sku:"HGW-BED-QBL",price:7200},
    {id:7,productId:5,name:"Green / 3-piece",sku:"UT-LWN-GRN",price:3990},
    {id:8,productId:5,name:"Blue / 3-piece",sku:"UT-LWN-BLU",price:3990},
    {id:9,productId:6,name:"Brown / Size 42",sku:"UT-CHP-42",price:4750},
    {id:10,productId:7,name:"30ml",sku:"GLW-VC-30",price:2350},
    {id:11,productId:8,name:"40L Grey",sku:"TMX-BP-40",price:9800}
  ],
  branches:[
    {id:1,name:"Karachi Warehouse",city:"Karachi",address:"Plot 14, Korangi Industrial Area",phone:"021-3456-1111"},
    {id:2,name:"Lahore Hub",city:"Lahore",address:"12-C Gulberg III",phone:"042-3567-2222"},
    {id:3,name:"Islamabad Pickup Point",city:"Islamabad",address:"Shop 4, F-11 Markaz",phone:"051-2345-3333"}
  ],
  inventory:[
    {id:1,variantId:1,branchId:1,stock:40,reorderLevel:10},
    {id:2,variantId:2,branchId:1,stock:25,reorderLevel:10},
    {id:3,variantId:3,branchId:3,stock:15,reorderLevel:5},
    {id:4,variantId:4,branchId:3,stock:8,reorderLevel:5},
    {id:5,variantId:5,branchId:2,stock:30,reorderLevel:8},
    {id:6,variantId:6,branchId:2,stock:22,reorderLevel:6},
    {id:7,variantId:7,branchId:1,stock:50,reorderLevel:12},
    {id:8,variantId:8,branchId:1,stock:35,reorderLevel:12},
    {id:9,variantId:9,branchId:1,stock:18,reorderLevel:6},
    {id:10,variantId:10,branchId:1,stock:3,reorderLevel:5},
    {id:11,variantId:11,branchId:3,stock:12,reorderLevel:4}
  ],
  buyers:[
    {id:1,name:"Ali Raza",email:"ali.raza@example.com",phone:"0300-1112223",city:"Lahore",joinedAt:"2024-11-02"},
    {id:2,name:"Sana Khan",email:"sana.khan@example.com",phone:"0321-4445556",city:"Karachi",joinedAt:"2024-12-10"},
    {id:3,name:"Bilal Ahmed",email:"bilal.ahmed@example.com",phone:"0333-7778889",city:"Islamabad",joinedAt:"2025-01-02"},
    {id:4,name:"Hina Malik",email:"hina.malik@example.com",phone:"0345-9990001",city:"Multan",joinedAt:"2025-01-15"}
  ],
  addresses:[
    {id:1,buyerId:1,label:"Home",line1:"House 22, Street 5, Model Town",city:"Lahore",province:"Punjab",postalCode:"54000",isDefault:true},
    {id:2,buyerId:2,label:"Home",line1:"Flat 3B, Sea Breeze, Clifton",city:"Karachi",province:"Sindh",postalCode:"75600",isDefault:true},
    {id:3,buyerId:3,label:"Office",line1:"Office 7, Evacuee Trust Complex",city:"Islamabad",province:"Islamabad",postalCode:"44000",isDefault:true},
    {id:4,buyerId:4,label:"Home",line1:"Street 9, Gulgasht",city:"Multan",province:"Punjab",postalCode:"66000",isDefault:false}
  ],
  wishlist:[
    {id:1,buyerId:1,productId:2,addedAt:"2025-01-10"},
    {id:2,buyerId:2,productId:4,addedAt:"2025-01-14"},
    {id:3,buyerId:3,productId:1,addedAt:"2025-01-19"}
  ],
  cart:[
    {id:1,buyerId:4,productId:5,variantId:7,qty:1},
    {id:2,buyerId:4,productId:7,variantId:10,qty:2},
    {id:3,buyerId:1,productId:3,variantId:5,qty:1}
  ],
  orders:[
    {id:1,code:"ORD-1001",buyerId:1,status:"Delivered",placedAt:"2025-01-12",total:16479,
      items:[{productId:1,variantId:1,qty:1,price:8499},{productId:5,variantId:7,qty:2,price:3990}]},
    {id:2,code:"ORD-1002",buyerId:2,status:"Shipped",placedAt:"2025-01-18",total:5450,
      items:[{productId:3,variantId:5,qty:1,price:5450}]},
    {id:3,code:"ORD-1003",buyerId:3,status:"Pending",placedAt:"2025-01-20",total:4700,
      items:[{productId:7,variantId:10,qty:2,price:2350}]}
  ],
  shipments:[
    {id:1,orderId:1,carrier:"TCS",trackingNo:"TRK-88001",status:"Delivered",dispatchedAt:"2025-01-13"},
    {id:2,orderId:2,carrier:"Leopards",trackingNo:"TRK-88213",status:"Dispatched",dispatchedAt:"2025-01-19"}
  ],
  orderTracking:[
    {id:1,shipmentId:1,status:"Picked up",note:"Collected from Karachi Warehouse",at:"2025-01-13T09:30:00"},
    {id:2,shipmentId:1,status:"Delivered",note:"Signed by buyer",at:"2025-01-15T14:05:00"},
    {id:3,shipmentId:2,status:"Picked up",note:"Collected from Lahore Hub",at:"2025-01-19T10:15:00"},
    {id:4,shipmentId:2,status:"In transit",note:"Reached Karachi sorting facility",at:"2025-01-20T22:40:00"}
  ],
  returns:[
    {id:1,orderId:1,reason:"One lawn shirt arrived with a damaged sleeve",status:"Approved",requestedAt:"2025-01-16"}
  ],
  refunds:[
    {id:1,returnId:1,orderId:1,amount:3990,method:"Original payment method",status:"Processed",processedAt:"2025-01-17"}
  ],
  reviews:[
    {id:1,productId:1,buyerId:3,rating:5,title:"Great sound",body:"Battery lasts two days of commutes.",status:"Published"},
    {id:2,productId:3,buyerId:2,rating:4,title:"Solid wok",body:"Heats evenly, lid fits well.",status:"Published"},
    {id:3,productId:5,buyerId:1,rating:3,title:"Colour slightly different",body:"Fabric quality is fine but greener than photos.",status:"Published"},
    {id:4,productId:7,buyerId:4,rating:5,title:"Visible difference",body:"Two weeks in and skin looks brighter.",status:"Pending"}
  ],
  questions:[
    {id:1,productId:2,buyerId:4,question:"Does it work with iPhones?",answer:"Yes, both Android and iPhone.",status:"Answered"},
    {id:2,productId:4,buyerId:3,question:"Is this pure cotton?",answer:"",status:"Waiting"}
  ],
  coupons:[
    {id:1,code:"SAVE10",type:"Percent",value:10,minTotal:2000,expiresAt:"2025-12-31",active:true},
    {id:2,code:"FLAT500",type:"Fixed",value:500,minTotal:5000,expiresAt:"2025-06-30",active:true}
  ],
  commissions:[
    {id:1,sellerId:1,rate:10,effectiveFrom:"2024-08-12",status:"Active"},
    {id:2,sellerId:2,rate:12,effectiveFrom:"2024-09-03",status:"Active"},
    {id:3,sellerId:3,rate:8,effectiveFrom:"2024-10-21",status:"Active"},
    {id:4,sellerId:4,rate:10,effectiveFrom:"2025-01-05",status:"Active"}
  ],
  sellerPayouts:[
    {id:1,sellerId:3,amount:7819,status:"Paid",period:"Order ORD-1001",sourceOrderId:1,paidAt:"2025-01-20"},
    {id:2,sellerId:1,amount:7182,status:"Pending",period:"Order ORD-1001",sourceOrderId:1,paidAt:""},
    {id:3,sellerId:2,amount:4796,status:"Pending",period:"Order ORD-1002",sourceOrderId:2,paidAt:""}
  ],
  disputes:[
    {id:1,orderId:2,openedBy:"Sana Khan (buyer)",subject:"Package arrived opened",status:"Open",openedAt:"2025-01-21"}
  ],
  users:[
    {id:1,name:"Ayesha Siddiqui",email:"admin@bazaarhub.pk",role:"Admin",status:"Active"},
    {id:2,name:"Omar Farooq",email:"omar@bazaarhub.pk",role:"Manager",status:"Active"},
    {id:3,name:"Fatima Noor",email:"fatima@karachikitchens.pk",role:"Seller",status:"Active"},
    {id:4,name:"Kamran Shah",email:"kamran@bazaarhub.pk",role:"Delivery",status:"Active"}
  ],
  settings:[
    {id:1,key:"storeName",value:"BazaarHub Demo"},
    {id:2,key:"currency",value:"PKR"},
    {id:3,key:"supportEmail",value:"support@bazaarhub.pk"}
  ],
  notifications:[
    {id:1,title:"Low stock alert",body:"Vitamin C Serum 30ml is below its reorder level.",audience:"Sellers",read:false,createdAt:"2025-01-20"},
    {id:2,title:"New dispute opened",body:"Order ORD-1002 has an open dispute.",audience:"All",read:false,createdAt:"2025-01-21"}
  ],
  contactMessages:[
    {id:1,name:"Usman Tariq",email:"usman@example.com",subject:"How do I become a seller?",message:"I want to list my handmade pottery. What documents are needed?",status:"New",createdAt:"2025-01-19"}
  ],
  tenants:[
    {id:1,name:"BazaarHub Main",subdomain:"main",planId:2,status:"Active"}
  ],
  plans:[
    {id:1,name:"Starter",pricePKR:6000,maxProducts:200,features:"Orders, payouts, reports, email support"},
    {id:2,name:"Growth",pricePKR:12000,maxProducts:2000,features:"Everything in Starter, branches, delivery roles, priority support"}
  ],
  subscriptions:[
    {id:1,tenantId:1,planId:2,status:"Active",startedAt:"2025-01-01"}
  ],
  subscriptionPayments:[
    {id:1,subscriptionId:1,amount:12000,status:"Paid",paidAt:"2025-01-01"}
  ],
  auditLog:[
    {id:998,at:"2025-01-20T08:00:00",user:"System seed",module:"orders",action:"created",recordId:3,detail:"Sample order seeded"},
    {id:999,at:"2025-01-21T09:15:00",user:"System seed",module:"disputes",action:"created",recordId:1,detail:"Sample dispute seeded"}
  ]
};