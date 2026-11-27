<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        // [kategori, nama, style, material, warna, lebar, dalam, tinggi, harga]
        $rows = [
            ['kursi', 'Kursi Makan Jati Minimalis', 'minimalis', 'kayu jati', 'natural', 45, 50, 90, 850000],
            ['kursi', 'Kursi Industrial Besi', 'industrial', 'besi', 'hitam', 42, 45, 85, 650000],
            ['kursi', 'Kursi Skandinavia Pinus', 'skandinavia', 'kayu pinus', 'putih', 48, 50, 82, 720000],
            ['kursi', 'Kursi Klasik Ukir', 'klasik', 'kayu jati', 'cokelat tua', 50, 55, 100, 1500000],

            ['meja', 'Meja Makan Jati Minimalis', 'minimalis', 'kayu jati', 'natural', 160, 90, 75, 4500000],
            ['meja', 'Meja Makan Industrial', 'industrial', 'besi dan kayu', 'hitam', 150, 80, 75, 3200000],
            ['meja', 'Meja Kerja Skandinavia', 'skandinavia', 'kayu pinus', 'putih', 120, 60, 75, 1800000],
            ['meja', 'Meja Tamu Klasik Mahoni', 'klasik', 'kayu mahoni', 'cokelat tua', 100, 60, 45, 2100000],
            ['meja', 'Meja Kopi Minimalis', 'minimalis', 'kayu mahoni', 'cokelat', 90, 50, 40, 950000],

            ['lemari', 'Lemari Pakaian Minimalis 2 Pintu', 'minimalis', 'kayu mahoni', 'putih', 100, 50, 190, 3800000],
            ['lemari', 'Rak Industrial Besi', 'industrial', 'besi', 'hitam', 100, 40, 180, 1900000],
            ['lemari', 'Rak Buku Skandinavia', 'skandinavia', 'kayu pinus', 'natural', 80, 30, 160, 1400000],
            ['lemari', 'Lemari Hias Klasik Jati', 'klasik', 'kayu jati', 'cokelat tua', 120, 45, 200, 6500000],

            ['sofa', 'Sofa 3 Dudukan Minimalis', 'minimalis', 'kain dan kayu', 'abu-abu', 200, 90, 85, 5200000],
            ['sofa', 'Sofa 2 Dudukan Skandinavia', 'skandinavia', 'kain dan kayu', 'krem', 160, 85, 80, 4100000],
            ['sofa', 'Sofa Industrial Kulit', 'industrial', 'kulit dan besi', 'cokelat', 190, 90, 80, 6800000],
        ];

        foreach ($rows as [$cat, $name, $style, $material, $color, $w, $d, $h, $price]) {
            Product::create([
                'category_id' => Category::where('slug', $cat)->first()->id,
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => "$name bergaya $style dengan bahan $material.",
                'price' => $price,
                'style' => $style,
                'material' => $material,
                'color' => $color,
                'width' => $w,
                'depth' => $d,
                'height' => $h,
            ]);
        }
    }
}