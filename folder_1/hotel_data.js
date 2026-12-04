const hotels = [
    {
        id: 1,
        name: "The Plaza",
        city: "New York",
        country: "United States",
        rating: 4.8,
        pricePerNight: 450,
        roomsAvailable: 12,
        amenities: ["Wi-Fi", "Spa", "Restaurant", "Gym"],
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        description: "Luxury accommodation near Central Park."
    },
    {
        id: 2,
        name: "Burj Al Arab",
        city: "Dubai",
        country: "United Arab Emirates",
        rating: 4.9,
        pricePerNight: 1200,
        roomsAvailable: 8,
        amenities: ["Private beach", "Pool", "Spa", "Airport transfer"],
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
        description: "Iconic luxury hotel on its own island."
    },
    {
        id: 3,
        name: "The Ritz Paris",
        city: "Paris",
        country: "France",
        rating: 4.7,
        pricePerNight: 980,
        roomsAvailable: 5,
        amenities: ["Spa", "Restaurant", "Pool", "Concierge"],
        image: "https://images.unsplash.com/photo-1551887371-3d4d6e1fdb5c",
        description: "Elegant hotel located in the heart of Paris."
    },
    {
        id: 4,
        name: "Shangri-La",
        city: "Singapore",
        country: "Singapore",
        rating: 4.8,
        pricePerNight: 420,
        roomsAvailable: 18,
        amenities: ["Pool", "Garden", "Gym", "Restaurant"],
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
        description: "A peaceful luxury hotel in Singapore's city center."
    },
    {
        id: 5,
        name: "Hotel Imperial",
        city: "Vienna",
        country: "Austria",
        rating: 4.6,
        pricePerNight: 350,
        roomsAvailable: 10,
        amenities: ["Spa", "Wi-Fi", "Restaurant", "Bar"],
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
        description: "Historic five-star hotel with royal-style interiors."
    },
    {
        id: 6,
        name: "Bellagio",
        city: "Las Vegas",
        country: "United States",
        rating: 4.7,
        pricePerNight: 290,
        roomsAvailable: 30,
        amenities: ["Casino", "Pool", "Shows", "Restaurants"],
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
        description: "Famous resort hotel with fountains and entertainment."
    },
    {
        id: 7,
        name: "Marina Bay Sands",
        city: "Singapore",
        country: "Singapore",
        rating: 4.8,
        pricePerNight: 520,
        roomsAvailable: 22,
        amenities: ["Infinity pool", "Casino", "Skypark", "Shopping"],
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
        description: "Landmark hotel featuring a rooftop infinity pool."
    },
    {
        id: 8,
        name: "The Peninsula",
        city: "Hong Kong",
        country: "Hong Kong",
        rating: 4.9,
        pricePerNight: 610,
        roomsAvailable: 7,
        amenities: ["Pool", "Spa", "Restaurant", "Airport transfer"],
        image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c",
        description: "Luxury hotel overlooking Victoria Harbour."
    },
    {
        id: 9,
        name: "Maya Beach Resort",
        city: "Phuket",
        country: "Thailand",
        rating: 4.5,
        pricePerNight: 180,
        roomsAvailable: 25,
        amenities: ["Beach", "Pool", "Spa", "Breakfast"],
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
        description: "Relaxing beachfront resort near Phuket attractions."
    },
    {
        id: 10,
        name: "The Oberoi",
        city: "Mumbai",
        country: "India",
        rating: 4.7,
        pricePerNight: 260,
        roomsAvailable: 16,
        amenities: ["Sea view", "Spa", "Pool", "Restaurant"],
        image: "https://images.unsplash.com/photo-1549638445-b6c0e3c0b9b0",
        description: "Premium waterfront hotel in Mumbai."
    }
];

function searchHotels({ city, country, maxPrice, minRating = 0 } = {}) {
    return hotels.filter((hotel) => {
        const cityMatch =
            !city || hotel.city.toLowerCase().includes(city.toLowerCase());

        const countryMatch =
            !country ||
            hotel.country.toLowerCase().includes(country.toLowerCase());

        return (
            cityMatch &&
            countryMatch &&
            hotel.pricePerNight <= (maxPrice || Infinity) &&
            hotel.rating >= minRating &&
            hotel.roomsAvailable > 0
        );
    });
}

function getHotelById(id) {
    return hotels.find((hotel) => hotel.id === Number(id));
}

export { hotels, searchHotels, getHotelById };

if (typeof module !== "undefined") {
    module.exports = { hotels, searchHotels, getHotelById };
}