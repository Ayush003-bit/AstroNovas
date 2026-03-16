
  
    import { StaticImageData } from "next/image";
    import Birthstone from "@/public/ProductsImg/Stones/BithStone.png"
    import Navratna from "@/public/ProductsImg/Stones/Navratna.png"
    import Healing from "@/public/ProductsImg/Stones/Healing-crystals.png"
    import Rudraksha from "@/public/ProductsImg/Stones/Rudraksha.png"
    import Gemstone from "@/public/ProductsImg/Stones/Gemstone-rings-pendants.png"
    import Braclet from "@/public/ProductsImg/Rudraksha/Rudraksha-Braclet.png"
    import Mala from "@/public/ProductsImg/Rudraksha/Rudraksha-Mala.png"
    import Siddha from "@/public/ProductsImg/Rudraksha/Siddha.png"
    import SingleRudra from "@/public/ProductsImg/Rudraksha/Single-Rudraksha.png"
    

    export interface ProductsData {

         id: number,
         sponsored: string,
         title: string,
         rating: string,
         order: string,
         price: string,
         discount: string,
         category: string,
         image: StaticImageData,
         description: string

    }


   export const productsData: ProductsData[] = [
         {

            id: 1,
            sponsored: "sponsored",
            title: "BirthStones",
            rating: "4.5",
            order: "15",
            price: "200",
            discount: "20% Off",
            category: "Gemstone",
            image: Birthstone,
            description: "Birthstones are gemstones that are traditionally associated with each month of the year."
            
         },

          {

            id: 2,
            sponsored: "sponsored",
            title: "Navratna",
            rating: "4.4",
            order: "22",
            price: "299",
            discount: "20% Off",
            category: "Gemstone",
            image: Navratna,
            description: "Navratna is a sacred combination of nine gemstones, each representing one of the nine planets in Vedic astrology."
            
         },

          {

            id: 3,
            sponsored: "sponsored",
            title: "Healing crystals",
            rating: "3.5",
            order: "20",
            price: "299",
            discount: "40% Off",
            category: "Gemstone",
            image: Healing,
            description: "Healing crystals are natural stones believed to carry positive energy and spiritual vibrations that help balance the mind, body, and spirit."
            
         },

          {

            id: 4,
            sponsored: "sponsored",
            title: "Rudraksha Beads",
            rating: "3.2",
            order: "12",
            price: "300",
            discount: "30% Off",
            category: "Rudraksha",
            image: Rudraksha,
            description: "Rudraksha beads are sacred seeds traditionally associated with Lord Shiva and are believed to provide spiritual protection, peace, and mental clarity"
            
         },

         {

            id: 5,
            sponsored: "sponsored",
            title: "Gemstones",
            rating: "3.0",
            order: "25",
            price: "399",
            discount: "35% Off",
            category: "Gemstone",
            image: Gemstone,
            description: "Gemstone rings and pendants are jewelry pieces featuring astrological gemstones that are believed to influence planetary energies."
            
         },

         {
            id: 6,
            sponsored: "sponsored",
            title: "Braclet",
            rating: "4.5",
            order: "24",
            price: "400",
            discount: "40% Off",
            category: "Rudraksha",
            image: Braclet,
            description: "Crafted from authentic Rudraksha beads, this mala supports meditation, spiritual growth, and helps create a calm and positive aura around the wearer."

         },

          {
            id: 7,
            sponsored: "sponsored",
            title: "Mala",
            rating: "4.3",
            order: "42",
            price: "199",
            discount: "45% Off",
            category: "Rudraksha",
            image: Mala,
            description: "Rudraksha Mala is a sacred bead necklace used for meditation and believed to bring peace, protection, and positive energy."

         },

         {
              id: 8,
              sponsored: "sponsored",
              title: "Siddha",
             rating: "4.3",
             order: "42",
             price: "299",
             discount: "45% Off",
              category: "Rudraksha",
              image: Siddha,
              description: "Siddha signifies spiritually activated items known for their powerful and positive energy."
         },

         {
            id:9,
            sponsored: "sponsored",
            title: "Rudraksha",
             rating: "4.7",
             order: "60",
            price: "99",
             discount: "45% Off",
            category: "Rudraksha",
            image: SingleRudra,
            description: "Single Rudraksha is a sacred bead known for enhancing focus, balance, and inner peace."
         }







         
    ]

