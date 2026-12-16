export type Equipment = {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 500, year: 2566 },
  { id: 2, name: 'Sony A7 IV', type: 'camera', status: 'borrowed', pricePerDay: 900, year: 2565 },
  { id: 3, name: 'MacBook Pro M3 14"', type: 'laptop', status: 'available', pricePerDay: 800, year: 2567 },
  { id: 4, name: 'Dell XPS 15', type: 'laptop', status: 'repair', pricePerDay: 650, year: 2564 },
  { id: 5, name: 'ASUS ROG Zephyrus G14', type: 'laptop', status: 'available', pricePerDay: 750, year: 2566 },
  { id: 6, name: 'DHT22 Temperature Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2563 },
  { id: 7, name: 'Ultrasonic HC-SR04 Pack', type: 'sensor', status: 'available', pricePerDay: 40, year: 2562 },
  { id: 8, name: 'LiDAR RPLIDAR A1', type: 'sensor', status: 'borrowed', pricePerDay: 300, year: 2565 },
  { id: 9, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 400, year: 2564 },
  { id: 10, name: 'BenQ TH585P Full HD', type: 'projector', status: 'available', pricePerDay: 450, year: 2566 },
];