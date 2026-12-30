// Copied from the StonkTicker firmware's /engine.js (CP_ENGINE in the .ino). Keep in step.
const FONTS = {"classic": [0, 0, 0, 0, 0, 62, 91, 79, 91, 62, 62, 107, 79, 107, 62, 28, 62, 124, 62, 28, 24, 60, 126, 60, 24, 28, 87, 125, 87, 28, 28, 94, 127, 94, 28, 0, 24, 60, 24, 0, 255, 231, 195, 231, 255, 0, 24, 36, 24, 0, 255, 231, 219, 231, 255, 48, 72, 58, 6, 14, 38, 41, 121, 41, 38, 64, 127, 5, 5, 7, 64, 127, 5, 37, 63, 90, 60, 231, 60, 90, 127, 62, 28, 28, 8, 8, 28, 28, 62, 127, 20, 34, 127, 34, 20, 95, 95, 0, 95, 95, 6, 9, 127, 1, 127, 0, 102, 137, 149, 106, 96, 96, 96, 96, 96, 148, 162, 255, 162, 148, 8, 4, 126, 4, 8, 16, 32, 126, 32, 16, 8, 8, 42, 28, 8, 8, 28, 42, 8, 8, 30, 16, 16, 16, 16, 12, 30, 12, 30, 12, 48, 56, 62, 56, 48, 6, 14, 62, 14, 6, 0, 0, 0, 0, 0, 0, 0, 95, 0, 0, 0, 7, 0, 7, 0, 20, 127, 20, 127, 20, 36, 42, 127, 42, 18, 35, 19, 8, 100, 98, 54, 73, 86, 32, 80, 0, 8, 7, 3, 0, 0, 28, 34, 65, 0, 0, 65, 34, 28, 0, 42, 28, 127, 28, 42, 8, 8, 62, 8, 8, 0, 128, 112, 48, 0, 8, 8, 8, 8, 8, 0, 0, 96, 96, 0, 32, 16, 8, 4, 2, 62, 81, 73, 69, 62, 0, 66, 127, 64, 0, 114, 73, 73, 73, 70, 33, 65, 73, 77, 51, 24, 20, 18, 127, 16, 39, 69, 69, 69, 57, 60, 74, 73, 73, 49, 65, 33, 17, 9, 7, 54, 73, 73, 73, 54, 70, 73, 73, 41, 30, 0, 0, 20, 0, 0, 0, 64, 52, 0, 0, 0, 8, 20, 34, 65, 20, 20, 20, 20, 20, 0, 65, 34, 20, 8, 2, 1, 89, 9, 6, 62, 65, 93, 89, 78, 124, 18, 17, 18, 124, 127, 73, 73, 73, 54, 62, 65, 65, 65, 34, 127, 65, 65, 65, 62, 127, 73, 73, 73, 65, 127, 9, 9, 9, 1, 62, 65, 65, 81, 115, 127, 8, 8, 8, 127, 0, 65, 127, 65, 0, 32, 64, 65, 63, 1, 127, 8, 20, 34, 65, 127, 64, 64, 64, 64, 127, 2, 28, 2, 127, 127, 4, 8, 16, 127, 62, 65, 65, 65, 62, 127, 9, 9, 9, 6, 62, 65, 81, 33, 94, 127, 9, 25, 41, 70, 38, 73, 73, 73, 50, 3, 1, 127, 1, 3, 63, 64, 64, 64, 63, 31, 32, 64, 32, 31, 63, 64, 56, 64, 63, 99, 20, 8, 20, 99, 3, 4, 120, 4, 3, 97, 89, 73, 77, 67, 0, 127, 65, 65, 65, 2, 4, 8, 16, 32, 0, 65, 65, 65, 127, 4, 2, 1, 2, 4, 64, 64, 64, 64, 64, 0, 3, 7, 8, 0, 32, 84, 84, 120, 64, 127, 40, 68, 68, 56, 56, 68, 68, 68, 40, 56, 68, 68, 40, 127, 56, 84, 84, 84, 24, 0, 8, 126, 9, 2, 24, 164, 164, 156, 120, 127, 8, 4, 4, 120, 0, 68, 125, 64, 0, 32, 64, 64, 61, 0, 127, 16, 40, 68, 0, 0, 65, 127, 64, 0, 124, 4, 120, 4, 120, 124, 8, 4, 4, 120, 56, 68, 68, 68, 56, 252, 24, 36, 36, 24, 24, 36, 36, 24, 252, 124, 8, 4, 4, 8, 72, 84, 84, 84, 36, 4, 4, 63, 68, 36, 60, 64, 64, 32, 124, 28, 32, 64, 32, 28, 60, 64, 48, 64, 60, 68, 40, 16, 40, 68, 76, 144, 144, 144, 124, 68, 100, 84, 76, 68, 0, 8, 54, 65, 0, 0, 0, 119, 0, 0, 0, 65, 54, 8, 0, 2, 1, 2, 4, 2, 60, 38, 35, 38, 60, 30, 161, 161, 97, 18, 58, 64, 64, 32, 122, 56, 84, 84, 85, 89, 33, 85, 85, 121, 65, 34, 84, 84, 120, 66, 33, 85, 84, 120, 64, 32, 84, 85, 121, 64, 12, 30, 82, 114, 18, 57, 85, 85, 85, 89, 57, 84, 84, 84, 89, 57, 85, 84, 84, 88, 0, 0, 69, 124, 65, 0, 2, 69, 125, 66, 0, 1, 69, 124, 64, 125, 18, 17, 18, 125, 240, 40, 37, 40, 240, 124, 84, 85, 69, 0, 32, 84, 84, 124, 84, 124, 10, 9, 127, 73, 50, 73, 73, 73, 50, 58, 68, 68, 68, 58, 50, 74, 72, 72, 48, 58, 65, 65, 33, 122, 58, 66, 64, 32, 120, 0, 157, 160, 160, 125, 61, 66, 66, 66, 61, 61, 64, 64, 64, 61, 60, 36, 255, 36, 36, 72, 126, 73, 67, 102, 43, 47, 252, 47, 43, 255, 9, 41, 246, 32, 192, 136, 126, 9, 3, 32, 84, 84, 121, 65, 0, 0, 68, 125, 65, 48, 72, 72, 74, 50, 56, 64, 64, 34, 122, 0, 122, 10, 10, 114, 125, 13, 25, 49, 125, 38, 41, 41, 47, 40, 38, 41, 41, 41, 38, 48, 72, 77, 64, 32, 56, 8, 8, 8, 8, 8, 8, 8, 8, 56, 47, 16, 200, 172, 186, 47, 16, 40, 52, 250, 0, 0, 123, 0, 0, 8, 20, 42, 20, 34, 34, 20, 42, 20, 8, 85, 0, 85, 0, 85, 170, 85, 170, 85, 170, 255, 85, 255, 85, 255, 0, 0, 0, 255, 0, 16, 16, 16, 255, 0, 20, 20, 20, 255, 0, 16, 16, 255, 0, 255, 16, 16, 240, 16, 240, 20, 20, 20, 252, 0, 20, 20, 247, 0, 255, 0, 0, 255, 0, 255, 20, 20, 244, 4, 252, 20, 20, 23, 16, 31, 16, 16, 31, 16, 31, 20, 20, 20, 31, 0, 16, 16, 16, 240, 0, 0, 0, 0, 31, 16, 16, 16, 16, 31, 16, 16, 16, 16, 240, 16, 0, 0, 0, 255, 16, 16, 16, 16, 16, 16, 16, 16, 16, 255, 16, 0, 0, 0, 255, 20, 0, 0, 255, 0, 255, 0, 0, 31, 16, 23, 0, 0, 252, 4, 244, 20, 20, 23, 16, 23, 20, 20, 244, 4, 244, 0, 0, 255, 0, 247, 20, 20, 20, 20, 20, 20, 20, 247, 0, 247, 20, 20, 20, 23, 20, 16, 16, 31, 16, 31, 20, 20, 20, 244, 20, 16, 16, 240, 16, 240, 0, 0, 31, 16, 31, 0, 0, 0, 31, 20, 0, 0, 0, 252, 20, 0, 0, 240, 16, 240, 16, 16, 255, 16, 255, 20, 20, 20, 255, 20, 16, 16, 16, 31, 0, 0, 0, 0, 240, 16, 255, 255, 255, 255, 255, 240, 240, 240, 240, 240, 255, 255, 255, 0, 0, 0, 0, 0, 255, 255, 15, 15, 15, 15, 15, 56, 68, 68, 56, 68, 252, 74, 74, 74, 52, 126, 2, 2, 6, 6, 2, 126, 2, 126, 2, 99, 85, 73, 65, 99, 56, 68, 68, 60, 4, 64, 126, 32, 30, 32, 6, 2, 126, 2, 2, 153, 165, 231, 165, 153, 28, 42, 73, 42, 28, 76, 114, 1, 114, 76, 48, 74, 77, 77, 48, 48, 72, 120, 72, 48, 188, 98, 90, 70, 61, 62, 73, 73, 73, 0, 126, 1, 1, 1, 126, 42, 42, 42, 42, 42, 68, 68, 95, 68, 68, 64, 81, 74, 68, 64, 64, 68, 74, 81, 64, 0, 0, 255, 1, 3, 224, 128, 255, 0, 0, 8, 8, 107, 107, 8, 54, 18, 54, 36, 54, 6, 15, 9, 15, 6, 0, 0, 24, 24, 0, 0, 0, 16, 16, 0, 48, 64, 255, 1, 1, 0, 31, 1, 1, 30, 0, 25, 29, 23, 18, 0, 60, 60, 60, 60, 0, 0, 0, 0, 0], "tt": {"bitmap": [0, 128, 128, 128, 0, 128, 160, 160, 160, 224, 160, 224, 160, 96, 192, 96, 192, 64, 128, 32, 64, 128, 32, 192, 192, 224, 160, 96, 128, 128, 64, 128, 128, 128, 64, 128, 64, 64, 64, 128, 160, 64, 160, 64, 224, 64, 64, 128, 224, 128, 32, 32, 64, 128, 128, 96, 160, 160, 160, 192, 64, 192, 64, 64, 64, 192, 32, 64, 128, 224, 192, 32, 64, 32, 192, 160, 160, 224, 32, 32, 224, 128, 192, 32, 192, 96, 128, 224, 160, 224, 224, 32, 64, 128, 128, 224, 160, 224, 160, 224, 224, 160, 224, 32, 192, 128, 0, 128, 64, 0, 64, 128, 32, 64, 128, 64, 32, 224, 0, 224, 128, 64, 32, 64, 128, 224, 32, 64, 0, 64, 64, 160, 224, 128, 96, 64, 160, 224, 160, 160, 192, 160, 192, 160, 192, 96, 128, 128, 128, 96, 192, 160, 160, 160, 192, 224, 128, 224, 128, 224, 224, 128, 224, 128, 128, 96, 128, 224, 160, 96, 160, 160, 224, 160, 160, 224, 64, 64, 64, 224, 32, 32, 32, 160, 64, 160, 160, 192, 160, 160, 128, 128, 128, 128, 224, 160, 224, 224, 160, 160, 160, 224, 224, 224, 160, 64, 160, 160, 160, 64, 192, 160, 192, 128, 128, 64, 160, 160, 224, 96, 192, 160, 224, 192, 160, 96, 128, 64, 32, 192, 224, 64, 64, 64, 64, 160, 160, 160, 160, 96, 160, 160, 160, 64, 64, 160, 160, 224, 224, 160, 160, 160, 64, 160, 160, 160, 160, 64, 64, 64, 224, 32, 64, 128, 224, 224, 128, 128, 128, 224, 128, 64, 32, 224, 32, 32, 32, 224, 64, 160, 224, 128, 64, 192, 96, 160, 224, 128, 192, 160, 160, 192, 96, 128, 128, 96, 32, 96, 160, 160, 96, 96, 160, 192, 96, 32, 64, 224, 64, 64, 96, 160, 224, 32, 64, 128, 192, 160, 160, 160, 128, 0, 128, 128, 128, 32, 0, 32, 32, 160, 64, 128, 160, 192, 192, 160, 192, 64, 64, 64, 224, 224, 224, 224, 160, 192, 160, 160, 160, 64, 160, 160, 64, 192, 160, 160, 192, 128, 96, 160, 160, 96, 32, 96, 128, 128, 128, 96, 192, 96, 192, 64, 224, 64, 64, 96, 160, 160, 160, 96, 160, 160, 224, 64, 160, 224, 224, 224, 160, 64, 64, 160, 160, 160, 96, 32, 64, 224, 96, 192, 224, 96, 64, 128, 64, 96, 128, 128, 0, 128, 128, 192, 64, 32, 64, 192, 96, 192, 128, 0, 128, 128, 128, 64, 224, 128, 224, 64, 96, 64, 224, 64, 224, 160, 64, 224, 64, 160, 160, 160, 64, 224, 64, 128, 128, 0, 128, 128, 96, 64, 160, 64, 192, 160, 96, 128, 96, 96, 160, 224, 0, 224, 64, 128, 64, 224, 32, 192, 192, 192, 160, 224, 64, 160, 64, 64, 224, 64, 0, 224, 192, 64, 96, 224, 96, 224, 64, 128, 160, 160, 160, 192, 128, 96, 160, 96, 96, 96, 224, 224, 224, 64, 32, 192, 128, 128, 128, 64, 160, 64, 0, 224, 128, 64, 128, 128, 128, 0, 96, 32, 128, 128, 0, 192, 96, 192, 192, 0, 96, 32, 64, 0, 64, 128, 224, 64, 32, 64, 224, 160, 64, 128, 64, 224, 160, 224, 0, 64, 224, 160, 96, 192, 64, 224, 160, 160, 64, 160, 224, 160, 192, 192, 160, 224, 160, 96, 192, 224, 192, 224, 96, 128, 128, 96, 32, 64, 64, 32, 224, 192, 224, 64, 128, 224, 192, 224, 224, 0, 224, 192, 224, 160, 0, 224, 192, 224, 64, 32, 224, 64, 224, 64, 128, 224, 64, 224, 224, 0, 224, 64, 224, 160, 0, 224, 64, 224, 192, 160, 224, 160, 192, 192, 96, 160, 224, 160, 64, 32, 224, 160, 224, 64, 128, 224, 160, 224, 224, 0, 224, 160, 224, 192, 96, 224, 160, 224, 160, 0, 224, 160, 224, 160, 64, 160, 96, 160, 224, 160, 192, 128, 64, 160, 160, 224, 32, 64, 160, 160, 224, 224, 0, 160, 160, 224, 160, 0, 160, 160, 224, 32, 64, 160, 224, 64, 128, 224, 160, 224, 128, 96, 160, 192, 160, 192, 128, 64, 32, 96, 160, 224, 64, 128, 96, 160, 224, 224, 0, 96, 160, 224, 96, 192, 96, 160, 224, 160, 0, 96, 160, 224, 96, 96, 96, 160, 224, 96, 224, 224, 192, 96, 128, 96, 32, 64, 64, 32, 96, 224, 96, 64, 128, 96, 224, 96, 224, 0, 96, 224, 96, 160, 0, 96, 224, 96, 128, 64, 128, 128, 128, 64, 128, 64, 64, 64, 224, 0, 64, 64, 64, 160, 0, 64, 64, 64, 96, 192, 96, 160, 96, 192, 96, 192, 160, 160, 64, 32, 64, 160, 64, 64, 128, 64, 160, 64, 224, 0, 64, 160, 64, 192, 96, 64, 160, 64, 160, 0, 64, 160, 64, 64, 0, 224, 0, 64, 96, 224, 160, 192, 128, 64, 160, 160, 96, 32, 64, 160, 160, 96, 224, 0, 160, 160, 96, 160, 0, 160, 160, 96, 32, 64, 160, 96, 32, 64, 128, 192, 160, 192, 128, 160, 0, 160, 96, 32, 64, 0, 96, 192, 224, 192, 96, 96, 224, 192, 224, 160, 96, 192, 96, 192, 160, 96, 192, 96, 192, 160, 0, 160, 64, 64, 160, 224, 96, 192, 224, 160, 224, 96, 192, 224, 0, 0, 128, 160, 96, 224, 224, 192, 96, 224, 160, 160, 160, 224], "glyphs": [[0, 8, 1, 2, 0, -5], [1, 8, 5, 2, 0, -5], [6, 8, 2, 4, 0, -5], [8, 8, 5, 4, 0, -5], [13, 8, 5, 4, 0, -5], [18, 8, 5, 4, 0, -5], [23, 8, 5, 4, 0, -5], [28, 8, 2, 2, 0, -5], [30, 8, 5, 3, 0, -5], [35, 8, 5, 3, 0, -5], [40, 8, 3, 4, 0, -5], [43, 8, 3, 4, 0, -4], [46, 8, 2, 3, 0, -2], [48, 8, 1, 4, 0, -3], [49, 8, 1, 2, 0, -1], [50, 8, 5, 4, 0, -5], [55, 8, 5, 4, 0, -5], [60, 8, 5, 3, 0, -5], [65, 8, 5, 4, 0, -5], [70, 8, 5, 4, 0, -5], [75, 8, 5, 4, 0, -5], [80, 8, 5, 4, 0, -5], [85, 8, 5, 4, 0, -5], [90, 8, 5, 4, 0, -5], [95, 8, 5, 4, 0, -5], [100, 8, 5, 4, 0, -5], [105, 8, 3, 2, 0, -4], [108, 8, 4, 3, 0, -4], [112, 8, 5, 4, 0, -5], [117, 8, 3, 4, 0, -4], [120, 8, 5, 4, 0, -5], [125, 8, 5, 4, 0, -5], [130, 8, 5, 4, 0, -5], [135, 8, 5, 4, 0, -5], [140, 8, 5, 4, 0, -5], [145, 8, 5, 4, 0, -5], [150, 8, 5, 4, 0, -5], [155, 8, 5, 4, 0, -5], [160, 8, 5, 4, 0, -5], [165, 8, 5, 4, 0, -5], [170, 8, 5, 4, 0, -5], [175, 8, 5, 4, 0, -5], [180, 8, 5, 4, 0, -5], [185, 8, 5, 4, 0, -5], [190, 8, 5, 4, 0, -5], [195, 8, 5, 4, 0, -5], [200, 8, 5, 4, 0, -5], [205, 8, 5, 4, 0, -5], [210, 8, 5, 4, 0, -5], [215, 8, 5, 4, 0, -5], [220, 8, 5, 4, 0, -5], [225, 8, 5, 4, 0, -5], [230, 8, 5, 4, 0, -5], [235, 8, 5, 4, 0, -5], [240, 8, 5, 4, 0, -5], [245, 8, 5, 4, 0, -5], [250, 8, 5, 4, 0, -5], [255, 8, 5, 4, 0, -5], [260, 8, 5, 4, 0, -5], [265, 8, 5, 4, 0, -5], [270, 8, 3, 4, 0, -4], [273, 8, 5, 4, 0, -5], [278, 8, 2, 4, 0, -5], [280, 8, 1, 4, 0, -1], [281, 8, 2, 3, 0, -5], [283, 8, 4, 4, 0, -4], [287, 8, 5, 4, 0, -5], [292, 8, 4, 4, 0, -4], [296, 8, 5, 4, 0, -5], [301, 8, 4, 4, 0, -4], [305, 8, 5, 4, 0, -5], [310, 8, 5, 4, 0, -4], [315, 8, 5, 4, 0, -5], [320, 8, 5, 2, 0, -5], [325, 8, 6, 4, 0, -5], [331, 8, 5, 4, 0, -5], [336, 8, 5, 4, 0, -5], [341, 8, 4, 4, 0, -4], [345, 8, 4, 4, 0, -4], [349, 8, 4, 4, 0, -4], [353, 8, 5, 4, 0, -4], [358, 8, 5, 4, 0, -4], [363, 8, 4, 4, 0, -4], [367, 8, 4, 4, 0, -4], [371, 8, 5, 4, 0, -5], [376, 8, 4, 4, 0, -4], [380, 8, 4, 4, 0, -4], [384, 8, 4, 4, 0, -4], [388, 8, 4, 4, 0, -4], [392, 8, 5, 4, 0, -4], [397, 8, 4, 4, 0, -4], [401, 8, 5, 4, 0, -5], [406, 8, 5, 2, 0, -5], [411, 8, 5, 4, 0, -5], [416, 8, 2, 4, 0, -5], [418, 8, 5, 2, 0, -5], [423, 8, 5, 4, 0, -5], [428, 8, 5, 4, 0, -5], [433, 8, 5, 4, 0, -5], [438, 8, 5, 4, 0, -5], [443, 8, 5, 2, 0, -5], [448, 8, 5, 4, 0, -5], [453, 8, 1, 4, 0, -5], [454, 8, 3, 4, 0, -5], [457, 8, 5, 4, 0, -5], [462, 8, 3, 3, 0, -5], [465, 8, 2, 4, 0, -4], [467, 8, 1, 3, 0, -3], [468, 8, 3, 4, 0, -5], [471, 8, 1, 4, 0, -5], [472, 8, 3, 4, 0, -5], [475, 8, 5, 4, 0, -5], [480, 8, 3, 4, 0, -5], [483, 8, 3, 4, 0, -5], [486, 8, 2, 3, 0, -5], [488, 8, 5, 4, 0, -5], [493, 8, 5, 4, 0, -5], [498, 8, 3, 4, 0, -4], [501, 8, 3, 4, 0, -3], [504, 8, 3, 2, 0, -5], [507, 8, 5, 4, 0, -5], [512, 8, 3, 3, 0, -5], [515, 8, 5, 4, 0, -5], [520, 8, 5, 4, 0, -5], [525, 8, 5, 4, 0, -5], [530, 8, 5, 4, 0, -5], [535, 8, 5, 4, 0, -5], [540, 8, 5, 4, 0, -5], [545, 8, 5, 4, 0, -5], [550, 8, 5, 4, 0, -5], [555, 8, 5, 4, 0, -5], [560, 8, 5, 4, 0, -5], [565, 8, 5, 4, 0, -5], [570, 8, 6, 4, 0, -5], [576, 8, 5, 4, 0, -5], [581, 8, 5, 4, 0, -5], [586, 8, 5, 4, 0, -5], [591, 8, 5, 4, 0, -5], [596, 8, 5, 4, 0, -5], [601, 8, 5, 4, 0, -5], [606, 8, 5, 4, 0, -5], [611, 8, 5, 4, 0, -5], [616, 8, 5, 4, 0, -5], [621, 8, 5, 4, 0, -5], [626, 8, 5, 4, 0, -5], [631, 8, 5, 4, 0, -5], [636, 8, 5, 4, 0, -5], [641, 8, 5, 4, 0, -5], [646, 8, 5, 4, 0, -5], [651, 8, 3, 4, 0, -4], [654, 8, 5, 4, 0, -5], [659, 8, 5, 4, 0, -5], [664, 8, 5, 4, 0, -5], [669, 8, 5, 4, 0, -5], [674, 8, 5, 4, 0, -5], [679, 8, 5, 4, 0, -5], [684, 8, 5, 4, 0, -5], [689, 8, 6, 4, 0, -5], [695, 8, 5, 4, 0, -5], [700, 8, 5, 4, 0, -5], [705, 8, 5, 4, 0, -5], [710, 8, 5, 4, 0, -5], [715, 8, 5, 4, 0, -5], [720, 8, 5, 4, 0, -5], [725, 8, 4, 4, 0, -4], [729, 8, 5, 4, 0, -4], [734, 8, 5, 4, 0, -5], [739, 8, 5, 4, 0, -5], [744, 8, 5, 4, 0, -5], [749, 8, 5, 4, 0, -5], [754, 8, 5, 3, 0, -5], [759, 8, 5, 3, 0, -5], [764, 8, 5, 4, 0, -5], [769, 8, 5, 4, 0, -5], [774, 8, 5, 4, 0, -5], [779, 8, 5, 4, 0, -5], [784, 8, 5, 4, 0, -5], [789, 8, 5, 4, 0, -5], [794, 8, 5, 4, 0, -5], [799, 8, 5, 4, 0, -5], [804, 8, 5, 4, 0, -5], [809, 8, 5, 4, 0, -5], [814, 8, 4, 4, 0, -4], [818, 8, 5, 4, 0, -5], [823, 8, 5, 4, 0, -5], [828, 8, 5, 4, 0, -5], [833, 8, 5, 4, 0, -5], [838, 8, 6, 4, 0, -5], [844, 8, 5, 4, 0, -4], [849, 8, 6, 4, 0, -5], [855, 8, 1, 2, 0, -1], [856, 8, 5, 4, 0, -5], [861, 8, 4, 4, 0, -4], [865, 8, 5, 4, 0, -5], [870, 8, 5, 4, 0, -5], [875, 8, 5, 4, 0, -5], [880, 8, 5, 4, 0, -5], [885, 8, 5, 4, 0, -5], [890, 8, 1, 2, 0, -1], [891, 8, 1, 2, 0, -1], [892, 8, 1, 2, 0, -3], [893, 8, 1, 4, 0, -1], [894, 8, 5, 4, 0, -5], [899, 8, 5, 4, 0, -5]], "first": 32, "yAdvance": 6}};

// Minimal Adafruit-GFX-compatible 64x32 framebuffer used by the StonkTicker demo.
// Mirrors the subset of calls the firmware uses so screens can be ported 1:1.
(function (root) {
  const W = 64, H = 32;
  function Gfx(fonts) {
    this.buf = new Uint8Array(W * H * 3);
    this.fonts = fonts;
    this.font = null; // null = classic 5x7
    this.size = 1;
    this.cx = 0; this.cy = 0;
    this.col = [255, 255, 255];
    this.night = false;
  }
  const P = Gfx.prototype;
  // RGB565 quantisation, like the real panel driver.
  function q(c) { return [c[0] & 0xF8, c[1] & 0xFC, c[2] & 0xF8]; }
  P.rgb = function (r, g, b) { return q([r | 0, g | 0, b | 0]); };
  P.tint = function (r, g, b) { // nightTint()
    if (!this.night) return this.rgb(r, g, b);
    const lum = Math.floor(0.299 * r + 0.587 * g + 0.114 * b);
    return this.rgb(lum, 0, 0);
  };
  P.clear = function () { this.buf.fill(0); };
  P.px = function (x, y, c) {
    x |= 0; y |= 0;
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = (y * W + x) * 3; this.buf[i] = c[0]; this.buf[i + 1] = c[1]; this.buf[i + 2] = c[2];
  };
  P.get = function (x, y) { const i = (y * W + x) * 3; return [this.buf[i], this.buf[i + 1], this.buf[i + 2]]; };
  P.hline = function (x, y, w, c) { for (let i = 0; i < w; i++) this.px(x + i, y, c); };
  P.vline = function (x, y, h, c) { for (let i = 0; i < h; i++) this.px(x, y + i, c); };
  P.fillRect = function (x, y, w, h, c) { for (let j = 0; j < h; j++) this.hline(x, y + j, w, c); };
  P.line = function (x0, y0, x1, y1, c) { // Bresenham, same as GFX writeLine
    const steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);
    if (steep) { [x0, y0] = [y0, x0]; [x1, y1] = [y1, x1]; }
    if (x0 > x1) { [x0, x1] = [x1, x0]; [y0, y1] = [y1, y0]; }
    const dx = x1 - x0, dy = Math.abs(y1 - y0); let err = dx >> 1; const ys = y0 < y1 ? 1 : -1;
    for (; x0 <= x1; x0++) { if (steep) this.px(y0, x0, c); else this.px(x0, y0, c); err -= dy; if (err < 0) { y0 += ys; err += dx; } }
  };
  P.circle = function (x0, y0, r, c) { // drawCircle
    let f = 1 - r, ddx = 1, ddy = -2 * r, x = 0, y = r;
    this.px(x0, y0 + r, c); this.px(x0, y0 - r, c); this.px(x0 + r, y0, c); this.px(x0 - r, y0, c);
    while (x < y) { if (f >= 0) { y--; ddy += 2; f += ddy; } x++; ddx += 2; f += ddx;
      this.px(x0 + x, y0 + y, c); this.px(x0 - x, y0 + y, c); this.px(x0 + x, y0 - y, c); this.px(x0 - x, y0 - y, c);
      this.px(x0 + y, y0 + x, c); this.px(x0 - y, y0 + x, c); this.px(x0 + y, y0 - x, c); this.px(x0 - y, y0 - x, c); }
  };
  P.fillTri = function (x0, y0, x1, y1, x2, y2, c) {
    const minY = Math.min(y0, y1, y2), maxY = Math.max(y0, y1, y2);
    for (let y = minY; y <= maxY; y++) {
      let xs = [];
      [[x0, y0, x1, y1], [x1, y1, x2, y2], [x2, y2, x0, y0]].forEach(([a, b, cc, d]) => {
        if ((y >= Math.min(b, d) && y <= Math.max(b, d)) && b !== d) xs.push(a + (y - b) * (cc - a) / (d - b));
        else if (b === d && y === b) { xs.push(a); xs.push(cc); }
      });
      if (!xs.length) continue;
      const l = Math.round(Math.min(...xs)), r = Math.round(Math.max(...xs));
      this.hline(l, y, r - l + 1, c);
    }
  };
  // ---- text ----
  P.setFont = function (f) { this.font = f || null; };
  P.setTextSize = function (s) { this.size = s; };
  P.setCursor = function (x, y) { this.cx = x; this.cy = y; };
  P.setTextColor = function (c) { this.col = c; };
  P.drawCharClassic = function (x, y, ch, c, s) {
    const f = this.fonts.classic, code = ch.charCodeAt(0);
    for (let i = 0; i < 5; i++) {
      let line = f[code * 5 + i];
      for (let j = 0; j < 8; j++, line >>= 1) if (line & 1) {
        if (s === 1) this.px(x + i, y + j, c); else this.fillRect(x + i * s, y + j * s, s, s, c);
      }
    }
  };
  P.ttGlyph = function (ch) { const t = this.fonts.tt; return t.glyphs[ch.charCodeAt(0) - t.first] || t.glyphs[0]; };
  P.drawCharTT = function (x, y, ch, c, s, clipTop, clipBot) {
    const t = this.fonts.tt; const g = this.ttGlyph(ch);
    let bo = g[0]; const w = g[1], h = g[2], xo = g[4], yo = g[5];
    let bits = 0, bit = 0;
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
      if (!(bit++ & 7)) bits = t.bitmap[bo++];
      if (bits & 0x80) {
        const py = y + (yo + yy) * s;
        if (clipTop === undefined || (py >= clipTop && py <= clipBot)) {
          if (s === 1) this.px(x + xo + xx, py, c); else this.fillRect(x + (xo + xx) * s, py, s, s, c);
        }
      }
      bits <<= 1;
    }
  };
  P.print = function (str) {
    str = String(str);
    for (const ch of str) {
      if (this.font === 'tt') { this.drawCharTT(this.cx, this.cy, ch, this.col, this.size); this.cx += this.ttGlyph(ch)[3] * this.size; }
      else { this.drawCharClassic(this.cx, this.cy, ch, this.col, this.size); this.cx += 6 * this.size; }
    }
  };
  // Classic font text width as GFX getTextBounds reports it (no trailing gap column).
  P.classicW = function (str, s) { return str.length ? str.length * 6 * s - s : 0; };
  // TomThumb: inked width (advance sum minus the 1px trailing gap).
  P.ttW = function (str) { let w = 0; for (const ch of String(str)) w += this.ttGlyph(ch)[3]; return w ? w - 1 : 0; };
  // Clip-aware TomThumb print (baseline y), used by the weather strip's slide transition.
  P.ttPrint = function (str, x, y, c, clipTop, clipBot) {
    for (const ch of String(str)) { this.drawCharTT(x, y, ch, c, 1, clipTop, clipBot); x += this.ttGlyph(ch)[3]; }
    return x;
  };
  // Alpha-blend helper for anti-aliased shapes (clock digits).
  P.blend = function (x, y, c, a) {
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    if (a >= 1) { this.px(x, y, c); return; }
    const o = this.get(x, y);
    this.px(x, y, q([o[0] + (c[0] - o[0]) * a, o[1] + (c[1] - o[1]) * a, o[2] + (c[2] - o[2]) * a]));
  };
  root.Gfx = Gfx; root.GFX_W = W; root.GFX_H = H;
})(typeof window !== 'undefined' ? window : globalThis);


// Staggered "smart clock" digits: each digit is built from a few thick strokes
// (capsules + elliptical arcs) evaluated as a signed distance per pixel, so it
// can be tilted, shifted and anti-aliased on a 64x32 matrix. Port of the same
// math lives in the firmware's drawClockContent().
(function (root) {
  // Primitive types: 0 = segment (x1,y1,x2,y2), 1 = elliptical arc (cx,cy,rx,ry,a0,a1 in degrees, a0<a1)
  // Glyph design box: 16 wide x 28 tall, y down. Angles: 0 = right, 90 = down.
  const D = {
    '0': [[1, 8, 14, 5.0, 11.0, 0, 360]],
    '1': [[0, 9.5, 3.2, 9.5, 24.8], [0, 9.5, 3.2, 4.0, 7.6]],
    '2': [[1, 8, 8.6, 5.0, 5.4, 175, 395], [0, 11.2, 13.3, 3.2, 24.8], [0, 3.2, 24.8, 13.4, 24.8]],
    '3': [[1, 8, 8.2, 4.6, 5.0, 160, 450], [1, 8, 19.0, 5.2, 5.8, 270, 520]],
    '4': [[0, 11.0, 3.2, 3.0, 18.4], [0, 3.0, 18.4, 13.6, 18.4], [0, 11.0, 10.5, 11.0, 24.8]],
    '5': [[0, 12.8, 3.2, 4.4, 3.2], [0, 4.4, 3.2, 3.9, 12.6], [1, 7.6, 17.4, 5.4, 7.4, 214, 505]],
    '6': [[1, 8, 18.4, 5.0, 6.4, 0, 360], [0, 11.6, 3.2, 3.6, 16.0]],
    '7': [[0, 2.8, 3.2, 13.2, 3.2], [0, 13.2, 3.2, 5.6, 24.8]],
    '8': [[1, 8, 8.4, 4.2, 5.2, 0, 360], [1, 8, 19.2, 5.0, 5.6, 0, 360]],
    '9': [[1, 8, 9.6, 5.0, 6.4, 0, 360], [0, 12.4, 12.0, 4.4, 24.8]],
  };
  const HALF = 2.55; // stroke half-width in design units

  function segDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    let t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = px - (x1 + t * dx), ey = py - (y1 + t * dy);
    return Math.sqrt(ex * ex + ey * ey);
  }
  function arcDist(px, py, cx, cy, rx, ry, a0, a1) {
    const qx = px - cx, qy = py - cy;
    if (a1 - a0 < 360) {
      // angle of the point in "ellipse parameter" space
      let a = Math.atan2(qy / ry, qx / rx) * 57.29578;
      while (a < a0) a += 360;
      if (a > a1) { // outside the arc's span: distance to nearest end cap
        const r0 = a0 / 57.29578, r1 = a1 / 57.29578;
        const d0 = Math.hypot(qx - rx * Math.cos(r0), qy - ry * Math.sin(r0));
        const d1 = Math.hypot(qx - rx * Math.cos(r1), qy - ry * Math.sin(r1));
        return d0 < d1 ? d0 : d1;
      }
    }
    // Inigo Quilez's first-order ellipse distance approximation
    const k0 = Math.hypot(qx / rx, qy / ry);
    const k1 = Math.hypot(qx / (rx * rx), qy / (ry * ry));
    if (k1 < 1e-4) return Math.min(rx, ry);
    return Math.abs(k0 * (k0 - 1) / k1);
  }
  function glyphDist(ch, x, y) {
    const prims = D[ch]; let d = 99;
    for (const p of prims) {
      const v = p[0] === 0 ? segDist(x, y, p[1], p[2], p[3], p[4]) : arcDist(x, y, p[1], p[2], p[3], p[4], p[5], p[6]);
      if (v < d) d = v;
    }
    return d - HALF;
  }
  // Per-slot "personality" so the readout looks hand-set and uneven, like the
  // reference smart clock: [x shift, y shift (px), tilt (deg), scale].
  const SLOTS4 = [[0, 1.5, -7, 1.00], [0, -1.0, 5, 0.97], [0, 2.0, -4, 1.02], [0, -0.5, 8, 0.98]];
  const SLOTS3 = [[0, 1.5, -6, 1.00], [0, -1.0, 6, 1.00], [0, 1.0, -5, 1.00]];

  // digits: [{ch, color, yOff}], placed left->right, later digits overlap earlier ones.
  function layout(n, compact) {
    const base = compact ? 0.78 : 0.98; // design units -> pixels
    const step = compact ? 12.0 : (n === 4 ? 14.2 : 17.0);
    const big = n === 3 ? 1.08 : 1.0;
    const sc = base * big;
    const total = step * (n - 1) + 16 * sc;
    const x0 = compact ? 1 : (64 - total) / 2;
    const slots = n === 4 ? SLOTS4 : SLOTS3;
    const out = [];
    for (let i = 0; i < n; i++) {
      const s = slots[i];
      out.push({ ox: x0 + i * step + s[0], oy: (compact ? 1.0 : (32 - 28 * sc) / 2) + s[1] * (compact ? 0.7 : 1), rot: s[2] * Math.PI / 180, sc: sc * s[3] });
    }
    return out;
  }
  // One glyph's transform: design box (16x28) placed with top-left (ox, oy), tilt rotDeg, scale sc.
  function glyphT(ch, col, ox, oy, rot, sc, dy) {
    const cx = ox + 8 * sc, cy = oy + 14 * sc + (dy || 0), rad = 17 * sc;
    return { ch, col, cx, cy, cos: Math.cos(rot), sin: Math.sin(rot), sc, x0: Math.floor(cx - rad), x1: Math.ceil(cx + rad), y0: Math.floor(cy - rad), y1: Math.ceil(cy + rad) };
  }
  // Composite glyphs back-to-front inside a pixel box: each later glyph darkens
  // what's under its 1px halo, then paints itself with an anti-aliased edge.
  function drawGlyphs(g, T, bx0, by0, bx1, by1) {
    bx0 = Math.max(0, bx0 | 0); by0 = Math.max(0, by0 | 0); bx1 = Math.min(63, bx1 | 0); by1 = Math.min(31, by1 | 0);
    for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
      let r = 0, gg = 0, b = 0, hit = false;
      for (const t of T) {
        if (x < t.x0 || x > t.x1 || y < t.y0 || y > t.y1) continue;
        const dx = x + 0.5 - t.cx, dy = y + 0.5 - t.cy;
        const lx = (dx * t.cos + dy * t.sin) / t.sc + 8;
        const ly = (-dx * t.sin + dy * t.cos) / t.sc + 14;
        const d = glyphDist(t.ch, lx, ly) * t.sc; // back to pixels
        const halo = clamp01(1.0 - (d - 1.3));
        if (halo > 0) { r *= 1 - halo; gg *= 1 - halo; b *= 1 - halo; }
        const a = clamp01(0.5 - d);
        if (a > 0) { r += (t.col[0] - r) * a; gg += (t.col[1] - gg) * a; b += (t.col[2] - b) * a; hit = true; }
      }
      if (hit) g.px(x, y, g.rgb(r, gg, b));
    }
  }
  // Render the whole clock cluster. items: [{ch, color, dy, slot}] (dy = roll offset in px).
  function drawDigitsSlots(g, items, n, compact) {
    const L = layout(n, compact);
    drawGlyphs(g, items.map(it => { const l = L[it.slot]; return glyphT(it.ch, it.color, l.ox, l.oy, l.rot, l.sc, it.dy); }), 0, 0, 63, 31);
  }
  // (v1.13.0) Big numbers (prices, temperature) in the same hand-set clock font.
  // h = ink height in px; '.' and '-' are drawn as plain pixels. Returns the x after the text.
  const NUM_STEP = 15.0, NUM_INK = 27;
  function clockNumWidth(str, h) {
    const sc = h / NUM_INK; let w = 0, nd = 0;
    for (const c of str) { if (c >= '0' && c <= '9') nd++; else if (c === '.') w += Math.max(4, Math.round(9 * sc)); else if (c === '-') w += Math.round(12 * sc); else if (c === ':') w += Math.max(5, Math.round(10 * sc)); }
    return w + (nd ? (nd - 1) * NUM_STEP * sc + 16 * sc : 0);
  }
  // (v1.16.30) prev/prog: odometer roll (see the C++ drawClockNumber()).
  function drawClockNumber(g, str, x, y, h, col, prev, prog) {
    const sc = h / NUM_INK, T = [], marks = [];
    let cx = x, k = 0, i = -1, rolling = false;
    for (const c of str) {
      i++;
      if (c >= '0' && c <= '9') {
        const s = SLOTS4[k++ % 4], oy = y - 0.65 * sc + s[1] * 0.4, rot = s[2] * 0.6 * Math.PI / 180;
        const pc = prev && prev[i];
        if (prog && prog[i] < 1 && pc >= '0' && pc <= '9' && pc !== c) {
          const e = 1 - (1 - prog[i]) * (1 - prog[i]), travel = h + 4;
          T.push(glyphT(+pc, col, cx, oy, rot, sc * s[3], e * travel), glyphT(+c, col, cx, oy, rot, sc * s[3], -(1 - e) * travel));
          rolling = true;
        } else T.push(glyphT(+c, col, cx, oy, rot, sc * s[3], 0));
        cx += NUM_STEP * sc;
      } else if (c === '.') { const w = Math.max(4, Math.round(9 * sc)); marks.push(['.', Math.round(cx + 2.5 * sc), Math.round(y + h - 2)]); cx += w; }
      else if (c === '-') { const w = Math.round(12 * sc); marks.push(['-', Math.round(cx + 2 * sc), Math.round(y + h / 2), w - 2]); cx += w; }
      else if (c === ':') { const w = Math.max(5, Math.round(10 * sc)), mx = Math.round(cx + (w - 2) / 2); marks.push(['.', mx, Math.round(y + h * 0.28)], ['.', mx, Math.round(y + h * 0.68)]); cx += w; }
    }
    if (rolling) drawGlyphs(g, T, x - 3, y - 1, cx + 16 * sc + 3, y + h + 1);
    else drawGlyphs(g, T, x - 3, y - 3, cx + 16 * sc + 3, y + h + 3);
    for (const m of marks) { if (m[0] === '.') g.fillRect(m[1], m[2], 2, 2, col); else g.fillRect(m[1], m[2], m[3], 2, col); }
    return x + clockNumWidth(str, h);
  }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function drawDigits(g, items, compact) { drawDigitsSlots(g, items.map((it, i) => Object.assign({ slot: i }, it)), items.length, compact); }
  root.ClockDigits = { drawDigits, drawDigitsSlots, drawGlyphs, glyphT, drawClockNumber, clockNumWidth, glyphDist, layout, D, HALF, SLOTS4, SLOTS3 };
})(typeof window !== 'undefined' ? window : globalThis);


// StonkTicker screens, ported from (and back to) the firmware. Every function
// here has a same-named C++ counterpart in stonkticker_v1.9.0.ino.
(function (root) {
  // ---- themes: only the fields the LED screens use (acc, br, mut) ----
  const THEMES = {
    woody:    { name: 'Woody',    acc: [255, 184, 61], br: [241, 228, 204], mut: [169, 147, 122] },
    midnight: { name: 'Midnight', acc: [94, 200, 255], br: [234, 242, 255], mut: [126, 141, 176] },
    mono:     { name: 'Mono',     acc: [60, 60, 60],   br: [17, 17, 17],    mut: [118, 118, 118] },
    custom:   { name: 'Custom',   acc: [255, 90, 130], br: [240, 240, 246], mut: null },
  };
  function themeOf(S) {
    const t = THEMES[S.theme] || THEMES.woody;
    if (t.mut) return t;
    // Custom: muted = text blended 45% toward background (same idea as buildCustomTheme())
    const bg = [18, 20, 28];
    return { acc: t.acc, br: t.br, mut: t.br.map((v, i) => Math.round(v + (bg[i] - v) * 0.45)) };
  }

  // ======================= shared drawing helpers =======================
  function fillCircleGradientV(g, cx, cy, r, top, bot) {
    for (let dy = -r; dy <= r; dy++) {
      const dx = Math.floor(Math.sqrt(r * r - dy * dy));
      const t = (dy + r) / (2 * r || 1);
      g.hline(cx - dx, cy + dy, dx * 2 + 1, g.tint(top[0] + (bot[0] - top[0]) * t, top[1] + (bot[1] - top[1]) * t, top[2] + (bot[2] - top[2]) * t));
    }
  }
  function fillRectGradientV(g, x, y, w, h, top, bot) {
    for (let row = 0; row < h; row++) {
      const t = row / Math.max(1, h - 1);
      g.hline(x, y + row, w, g.tint(top[0] + (bot[0] - top[0]) * t, top[1] + (bot[1] - top[1]) * t, top[2] + (bot[2] - top[2]) * t));
    }
  }
  // 5-row mini bitmaps for the weather detail strip; '#' = lit
  const MINI = {
    therm: ['.#.', '.#.', '.#.', '###', '###'],
    drop:  ['..#..', '.###.', '#####', '#####', '.###.'],
    wind:  ['####.', '....#', '####.', '.....', '###..'],
    umb:   ['.###.', '#####', '..#..', '..#..', '.##..'],
    rise:  ['..#..', '.###.', '.....', '.###.', '#####'],
    set:   ['.###.', '..#..', '.....', '.###.', '#####'],
    up:    ['.#.', '###'],
    down:  ['###', '.#.'],
  };
  function drawMini(g, name, x, y, c, clipTop, clipBot) {
    const rows = MINI[name];
    for (let j = 0; j < rows.length; j++) {
      if (clipTop !== undefined && (y + j < clipTop || y + j > clipBot)) continue;
      for (let i = 0; i < rows[j].length; i++) if (rows[j][i] === '#') g.px(x + i, y + j, c);
    }
  }
  // 2x2 degree mark for TomThumb-sized numbers
  function ttDegree(g, x, y, c, clipTop, clipBot) {
    for (let j = 0; j < 2; j++) if (clipTop === undefined || (y + j >= clipTop && y + j <= clipBot)) { g.px(x, y + j, c); g.px(x + 1, y + j, c); }
  }

  // ======================= weather icons =======================
  // Cloud: three gradient bumps on a flat base. (cx, cyb) = centre / base row.
  function cloud(g, cx, cyb, top, bot, small) {
    if (small) {
      fillCircleGradientV(g, cx - 3, cyb, 2, top, bot);
      fillCircleGradientV(g, cx, cyb - 1, 3, top, bot);
      fillCircleGradientV(g, cx + 3, cyb, 2, top, bot);
      fillRectGradientV(g, cx - 5, cyb, 11, 3, top, bot);
      return;
    }
    fillCircleGradientV(g, cx - 5, cyb, 4, top, bot);
    fillCircleGradientV(g, cx, cyb - 2, 5, top, bot);
    fillCircleGradientV(g, cx + 5, cyb, 4, top, bot);
    fillRectGradientV(g, cx - 9, cyb, 19, 5, top, bot);
  }
  const WHITE = [[255, 255, 255], [196, 198, 212]];
  const GREY = [[170, 172, 186], [108, 110, 126]];
  const RAINC = [[200, 204, 222], [120, 124, 160]];
  const STORMC = [[128, 122, 146], [66, 62, 88]];
  const SUN = [[255, 238, 120], [255, 140, 20]];

  function sun(g, cx, cy, r, ms, rayIn, rayLen) {
    fillCircleGradientV(g, cx, cy, r, SUN[0], SUN[1]);
    // glossy highlight, upper-left
    const hr = Math.max(1, Math.floor(r / 3));
    fillCircleGradientV(g, cx - Math.floor(r / 3), cy - Math.floor(r / 3), hr, [255, 255, 245], [255, 244, 190]);
    // rays: straight + diagonal sets take turns glowing
    const phase = Math.floor(ms / 700) % 2;
    const bright = g.tint(255, 200, 60), dim = g.tint(150, 95, 20);
    const d = rayIn, dd = Math.round(rayIn * 0.72);
    for (let k = 0; k < rayLen; k++) {
      const cs = phase ? bright : dim, cd = phase ? dim : bright;
      g.px(cx + d + k, cy, cs); g.px(cx - d - k, cy, cs); g.px(cx, cy + d + k, cs); g.px(cx, cy - d - k, cs);
      g.px(cx + dd + k, cy + dd + k, cd); g.px(cx - dd - k, cy + dd + k, cd); g.px(cx + dd + k, cy - dd - k, cd); g.px(cx - dd - k, cy - dd - k, cd);
    }
  }
  function moon(g, cx, cy, r, ms, stars, bx, by) {
    // crescent = disc minus an offset disc
    const ox = Math.round(r * 0.6), oy = -Math.round(r * 0.45), r2 = r - 1;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r + r * 0.6) continue;
      const ex = dx - ox, ey = dy - oy;
      if (ex * ex + ey * ey <= r2 * r2) continue;
      const t = (dy + r) / (2 * r);
      g.px(cx + dx, cy + dy, g.tint(255 - 35 * t, 246 - 40 * t, 200 - 60 * t));
    }
    if (stars) {
      const S = [[17, 3, 0], [20, 10, 1], [13, 2, 2]];
      for (const [sx, sy, p] of S) {
        const on = (Math.floor(ms / 450) + p) % 3 !== 0;
        g.px(bx + sx, by + sy, on ? g.tint(255, 255, 220) : g.tint(90, 90, 70));
      }
    }
  }
  function category(code) {
    if (code === 0) return 'clear';
    if (code === 1 || code === 2) return 'partly';
    if (code === 3) return 'overcast';
    if (code === 45 || code === 48) return 'fog';
    if (code >= 51 && code <= 57) return 'drizzle';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'storm';
    return 'overcast';
  }
  function conditionLabel(code, isDay) {
    switch (category(code)) {
      case 'clear': return isDay ? 'SUNNY' : 'CLEAR';
      case 'partly': return 'PT CLOUDY';
      case 'overcast': return 'CLOUDY';
      case 'fog': return 'FOGGY';
      case 'drizzle': return 'DRIZZLE';
      case 'rain': return (code >= 80) ? 'SHOWERS' : 'RAIN';
      case 'snow': return 'SNOW';
      case 'storm': return 'T-STORMS';
    }
    return '';
  }
  // Big animated icon, always inside a 22x22 box at (bx, by) - nothing spills
  // into the text areas (the old icon's drops ran into the day label).
  function drawWxIconBig(g, code, isDay, bx, by, ms) {
    const cat = category(code);
    const drift = (Math.floor(ms / 600) % 4) < 2 ? 0 : 1; // 1px cloud bob
    if (cat === 'clear') {
      if (isDay) sun(g, bx + 11, by + 11, 6, ms, 8, 2);
      else moon(g, bx + 9, by + 11, 8, ms, true, bx, by);
      return;
    }
    if (cat === 'partly') {
      if (isDay) sun(g, bx + 7, by + 6, 5, ms, 7, 2);
      else moon(g, bx + 7, by + 7, 6, ms, false);
      cloud(g, bx + 14 + drift, by + 16, GREY[0], GREY[1]);
      cloud(g, bx + 12 + drift, by + 17, WHITE[0], WHITE[1]);
      return;
    }
    if (cat === 'overcast') {
      cloud(g, bx + 14 - drift, by + 9, GREY[0], GREY[1]);
      cloud(g, bx + 9 + drift, by + 15, WHITE[0], WHITE[1]);
      return;
    }
    if (cat === 'fog') {
      cloud(g, bx + 11, by + 8, GREY[0], GREY[1]);
      const off = Math.floor(ms / 250) % 6;
      for (let k = 0; k < 3; k++) {
        const y = by + 15 + k * 3, shade = 200 - k * 35;
        for (let x = 0; x < 20; x++) if (((x + off + k * 2) % 6) < 4) g.px(bx + 1 + x, y, g.tint(shade, shade, shade + 10));
      }
      return;
    }
    // precipitation: cloud on top half, motion below it (rows by+14..by+21)
    const c = cat === 'storm' ? STORMC : (cat === 'snow' ? WHITE : RAINC);
    cloud(g, bx + 11 + drift, by + 7, c[0], c[1]);
    if (cat === 'drizzle' || cat === 'rain') {
      const heavy = cat === 'rain';
      const cols = heavy ? [4, 8, 12, 16, 20] : [5, 11, 17];
      const speed = heavy ? 70 : 140, len = heavy ? 2 : 1;
      const dc = g.tint(90, 150, 255);
      cols.forEach((x, i) => {
        const p = (Math.floor(ms / speed) + i * 3) % 8;
        for (let k = 0; k < len; k++) { const y = by + 14 + p + k; if (y <= by + 21) g.px(bx + x - Math.floor(p / 4), y, dc); }
      });
      return;
    }
    if (cat === 'snow') {
      const fc = g.tint(255, 255, 255);
      [4, 9, 14, 19].forEach((x, i) => {
        const p = (Math.floor(ms / 260) + i * 2) % 8;
        const wob = (Math.floor(ms / 520) + i) % 2;
        g.px(bx + x + wob, by + 14 + p, fc);
      });
      return;
    }
    if (cat === 'storm') {
      const flash = (ms % 2600) < 180 || ((ms % 2600) > 300 && (ms % 2600) < 380);
      const bc = flash ? g.tint(255, 236, 60) : g.tint(160, 130, 30);
      const B = [[12, 13], [11, 14], [10, 15], [9, 16], [10, 16], [11, 16], [12, 16], [11, 17], [10, 18], [9, 19], [8, 20]];
      B.forEach(([x, y]) => g.px(bx + x, by + y, bc));
      const dc = g.tint(90, 150, 255);
      [4, 17].forEach((x, i) => { const p = (Math.floor(ms / 80) + i * 4) % 7; g.px(bx + x, by + 14 + p, dc); g.px(bx + x, by + 15 + p, dc); });
    }
  }
  // Small static icon for the 3-day forecast, inside a 13x10 box at (bx, by).
  // Small forecast icon in a 13x10 box at (bx, by), animated like the big one (v1.12.0).
  function drawWxIconSmall(g, code, bx, by, ms) {
    ms = ms || 0;
    const cat = category(code);
    const drift = ((Math.floor(ms / 700)) % 4) < 2 ? 0 : 1;
    if (cat === 'clear') {
      fillCircleGradientV(g, bx + 6, by + 5, 3, SUN[0], SUN[1]);
      const ph = Math.floor(ms / 500) % 2, on = g.tint(255, 190, 50), dim = g.tint(150, 95, 25);
      const a = ph ? dim : on, b = ph ? on : dim; // straight and diagonal rays take turns
      g.px(bx + 6, by, a); g.px(bx + 6, by + 10, a); g.px(bx + 1, by + 5, a); g.px(bx + 11, by + 5, a);
      g.px(bx + 2, by + 1, b); g.px(bx + 10, by + 1, b); g.px(bx + 2, by + 9, b); g.px(bx + 10, by + 9, b);
      return;
    }
    if (cat === 'partly') {
      fillCircleGradientV(g, bx + 4, by + 3, 3, SUN[0], SUN[1]);
      cloud(g, bx + 7 + drift, by + 6, WHITE[0], WHITE[1], true);
      return;
    }
    if (cat === 'overcast' || cat === 'fog') {
      cloud(g, bx + 8 + drift, by + 4, GREY[0], GREY[1], true);
      cloud(g, bx + 6 - drift, by + 6, WHITE[0], WHITE[1], true);
      return;
    }
    const c = cat === 'storm' ? STORMC : (cat === 'snow' ? WHITE : RAINC);
    cloud(g, bx + 6, by + 3, c[0], c[1], true);
    if (cat === 'snow') {
      const f = g.tint(255, 255, 255);
      [3, 7, 10].forEach((x, i) => { const p = (Math.floor(ms / 320) + i) % 3, wob = (Math.floor(ms / 640) + i) % 2; g.px(bx + x + wob - 1, by + 7 + p, f); });
      return;
    }
    if (cat === 'storm') {
      const m = ms % 2600, flash = m < 180 || (m > 300 && m < 380);
      const b = flash ? g.tint(255, 236, 60) : g.tint(160, 130, 30);
      g.px(bx + 7, by + 7, b); g.px(bx + 6, by + 8, b); g.px(bx + 7, by + 8, b); g.px(bx + 6, by + 9, b);
      const d = g.tint(90, 150, 255), p = Math.floor(ms / 110) % 3;
      g.px(bx + 3, by + 7 + p, d); g.px(bx + 10, by + 7 + (p + 1) % 3, d);
      return;
    }
    const heavy = cat === 'rain', d = g.tint(90, 150, 255), speed = heavy ? 110 : 190;
    [3, 6, 9].forEach((x, i) => {
      const p = (Math.floor(ms / speed) + i * 2) % 3;
      g.px(bx + x - (p > 1 ? 1 : 0), by + 7 + p, d);
      if (heavy && p < 2) g.px(bx + x - (p > 0 ? 1 : 0), by + 8 + p, d);
    });
  }
  // Forecast days at 30%+ chance of precipitation show a rain icon (snow at or below freezing)
  // even when the day's weather code is just clouds (v1.12.0).
  function forecastIconCode(code, pop, hi, fahrenheit) {
    const cat = category(code);
    if (pop >= 30 && (cat === 'clear' || cat === 'partly' || cat === 'overcast' || cat === 'fog')) return hi <= (fahrenheit ? 32 : 0) ? 71 : 61;
    return code;
  }

  // ======================= weather screen =======================
  function hm(mins, h24) { let h = Math.floor(mins / 60) % 24; const m = mins % 60; if (!h24) { h = h % 12; if (h === 0) h = 12; } return h + ':' + (m < 10 ? '0' : '') + m; }
  // Builds the detail strip's items (icon, colour, text) from whatever the last fetch returned.
  function stripItems(W, S, hiloInStrip) {
    const items = [];
    const unitW = S.fahrenheit ? 'MPH' : 'KMH';
    if (hiloInStrip) items.push({ icon: 'up', col: [255, 150, 90], text: Math.round(W.hi) + '/' + Math.round(W.lo), deg: false, arrowPair: true });
    items.push({ icon: 'therm', col: [255, 120, 80], text: String(Math.round(W.feels)), deg: true });
    items.push({ icon: 'drop', col: [80, 160, 255], text: Math.round(W.humidity) + '%' });
    items.push({ icon: 'wind', col: [170, 220, 255], text: Math.round(W.wind) + unitW });
    items.push({ icon: 'umb', col: [130, 170, 255], text: Math.round(W.pop) + '%' });
    // next sun event, in the forecast location's own local time
    const now = W.nowMin;
    let ev;
    if (now < W.sunrise) ev = { icon: 'rise', t: W.sunrise };
    else if (now < W.sunset) ev = { icon: 'set', t: W.sunset };
    else ev = { icon: 'rise', t: W.sunriseTmrw };
    items.push({ icon: ev.icon, col: [255, 190, 70], text: hm(ev.t, S.clock24h) });
    items.push({ icon: null, label: 'UV', col: [200, 130, 255], text: String(Math.round(W.uv)) });
    if (items.length % 2) items.push(null);
    return items;
  }
  function drawStripItem(g, it, x, y, br, clipTop, clipBot) {
    if (!it) return;
    let tx = x;
    const ic = g.tint(it.col[0], it.col[1], it.col[2]);
    if (it.icon) { const w = MINI[it.icon][0].length; drawMini(g, it.icon, x, y - 5, ic, clipTop, clipBot); tx = x + w + 2; }
    else if (it.label) tx = g.ttPrint(it.label, x, y, ic, clipTop, clipBot) + 1;
    const endX = g.ttPrint(it.text, tx, y, br, clipTop, clipBot);
    if (it.deg) ttDegree(g, endX, y - 5, br, clipTop, clipBot);
  }
  const STRIP_PAGE_MS = 2000, STRIP_SLIDE_MS = 260;

  function drawWeatherNow(g, S, W, ms, th) {
    const br = g.tint(...th.br), mut = g.tint(...th.mut);
    drawWxIconBig(g, W.code, W.isDay, 0, 1, ms);
    // big temperature, classic font x2
    const t = String(Math.round(W.temp));
    const wide = t.length >= 3;
    const tx = 23;
    const tEnd = ClockDigits.drawClockNumber(g, t, tx, 2, 15, br); // (v1.13.0) clock font
    if (wide) g.circle(Math.round(tEnd) + 1, 3, 1, br); else g.circle(Math.round(tEnd) + 2, 4, 2, br);
    // hi / lo column (when the temp leaves room for it)
    if (!wide) {
      const hi = String(Math.round(W.hi)), lo = String(Math.round(W.lo));
      const colW = Math.max(g.ttW(hi), g.ttW(lo)) + 4;
      const cx = 64 - colW;
      drawMini(g, 'up', cx, 4, g.tint(255, 150, 90)); g.ttPrint(hi, cx + 4, 8, br);
      drawMini(g, 'down', cx, 11, g.tint(110, 170, 255)); g.ttPrint(lo, cx + 4, 15, mut);
    }
    // condition label under the temperature
    g.ttPrint(conditionLabel(W.code, W.isDay), 24, 23, g.tint(...th.acc));
    // divider + rotating detail strip (2 items per page, slides up)
    g.hline(0, 24, 64, g.tint(th.mut[0] * 0.28, th.mut[1] * 0.28, th.mut[2] * 0.28));
    const items = stripItems(W, S, wide);
    const pages = items.length / 2;
    const p = Math.floor(ms / STRIP_PAGE_MS) % pages;
    const inPage = ms % STRIP_PAGE_MS;
    const drawPage = (pi, dy) => { drawStripItem(g, items[pi * 2], 0, 31 + dy, br, 26, 31); drawStripItem(g, items[pi * 2 + 1], 33, 31 + dy, br, 26, 31); };
    if (inPage < STRIP_SLIDE_MS && pages > 1) {
      const f = inPage / STRIP_SLIDE_MS, off = Math.round(f * 7);
      drawPage((p - 1 + pages) % pages, -off);
      drawPage(p, 7 - off);
    } else drawPage(p, 0);
  }
  function drawWeatherForecast(g, S, W, th, ms) {
    const br = g.tint(...th.br), mut = g.tint(...th.mut), acc = g.tint(...th.acc);
    const sep = g.tint(th.mut[0] * 0.25, th.mut[1] * 0.25, th.mut[2] * 0.25);
    const X = [0, 21, 42], WID = [21, 21, 22];
    for (let i = 0; i < 3; i++) {
      const f = W.fc[i]; if (!f) continue;
      const x0 = X[i], w = WID[i];
      const day = f.day;
      g.ttPrint(day, x0 + Math.floor((w - g.ttW(day)) / 2), 6, acc);
      drawWxIconSmall(g, forecastIconCode(f.code, f.pop, f.hi, S.fahrenheit), x0 + Math.floor((w - 13) / 2), 8, ms);
      const hi = String(Math.round(f.hi)), lo = String(Math.round(f.lo));
      const tw = g.ttW(hi) + 2 + g.ttW(lo);
      const sx = x0 + Math.floor((w - tw) / 2);
      g.ttPrint(lo, g.ttPrint(hi, sx, 24, br) + 2, 24, mut);
      const pop = Math.round(f.pop) + '%';
      const pw = g.ttW(pop) + 6;
      const px0 = x0 + Math.floor((w - pw) / 2);
      drawMini(g, 'drop', px0, 27, g.tint(80, 160, 255));
      // the 5x5 drop is a bit tall next to digits: reuse its top 4 rows only
      g.ttPrint(pop, px0 + 6, 32, mut);
    }
  }
  // slideMs = how long this slide has been up; pageMs = Now/Forecast split.
  function drawWeather(g, S, slideMs, pageMs) {
    const W = S.weather; const th = themeOf(S);
    if (!W) { g.setFont(null); g.setTextSize(1); g.setTextColor(g.tint(140, 140, 140)); g.setCursor(10, 13); g.print('Set ZIP'); return; }
    const page = Math.floor(slideMs / pageMs) % 2;
    if (page === 0) drawWeatherNow(g, S, W, slideMs, th);
    else drawWeatherForecast(g, S, W, th, slideMs);
  }

  // ======================= clock =======================
  const ROLL_MS = 320;
  function clockDigits(S, t) {
    let h = t.h;
    if (!S.clock24h) { h = h % 12; if (h === 0) h = 12; }
    const hs = S.clock24h ? String(h).padStart(2, '0') : String(h); // 12h: no leading zero (9:41 -> 941)
    return hs + String(t.m).padStart(2, '0');
  }
  // state carries per-digit roll info between frames, like the firmware's statics
  function drawClock(g, S, t, nowMs, state) {
    const th = themeOf(S);
    const ds = clockDigits(S, t);
    if (!state.last || state.last.length !== ds.length) { state.last = ds; state.prev = ds; state.start = ds.split('').map(() => 0); }
    for (let i = 0; i < ds.length; i++) {
      if (ds[i] !== state.last[i] && !state.start[i]) {
        state.prev = state.prev.substring(0, i) + state.last[i] + state.prev.substring(i + 1);
        state.last = state.last.substring(0, i) + ds[i] + state.last.substring(i + 1);
        state.start[i] = nowMs;
      }
      if (state.start[i] && nowMs - state.start[i] >= ROLL_MS) state.start[i] = 0;
    }
    const n = ds.length;
    const hourCol = g.tint(...th.mut), minCol = g.tint(...th.acc);
    const items = [];
    const secMode = S.clockSec | 0; // 0 off, 1 digits, 2 bar
    const compact = secMode === 1;
    for (let i = 0; i < n; i++) {
      const col = i < n - 2 ? hourCol : minCol;
      if (state.start[i]) {
        let f = (nowMs - state.start[i]) / ROLL_MS; if (f > 1) f = 1;
        const e = 1 - Math.pow(1 - f, 3); // ease-out so it settles softly
        const travel = 32;
        items.push({ ch: state.prev[i], color: col, dy: -e * travel, slot: i });
        items.push({ ch: ds[i], color: col, dy: travel - e * travel, slot: i });
      } else items.push({ ch: ds[i], color: col, dy: 0, slot: i });
    }
    const L = ClockDigits.layout(n, compact);
    const T = items.map(it => { const l = L[it.slot]; return ClockDigits.glyphT(it.ch, it.color, l.ox, l.oy, l.rot, l.sc, it.dy); });
    if (secMode === 1) { // seconds: two small rolling digits tucked bottom-right
      const ss = String(t.s).padStart(2, '0'), sc = 0.48, secCol = g.tint(...th.br);
      if (!state.sl || state.sl.length !== 2) { state.sl = ss; state.sp = ss; state.ss = [0, 0]; }
      for (let i = 0; i < 2; i++) {
        if (ss[i] !== state.sl[i] && !state.ss[i]) { state.sp = state.sp.substring(0, i) + state.sl[i] + state.sp.substring(i + 1); state.sl = state.sl.substring(0, i) + ss[i] + state.sl.substring(i + 1); state.ss[i] = nowMs; }
        if (state.ss[i] && nowMs - state.ss[i] >= ROLL_MS) state.ss[i] = 0;
        const ox = 48.4 + i * 6.8, oy = 17.9, rot = (i ? 6 : -5) * Math.PI / 180;
        if (state.ss[i]) {
          let f = (nowMs - state.ss[i]) / ROLL_MS; if (f > 1) f = 1; const e = 1 - Math.pow(1 - f, 3);
          T.push(ClockDigits.glyphT(+state.sp[i], secCol, ox, oy, rot, sc, -e * 16));
          T.push(ClockDigits.glyphT(+ss[i], secCol, ox, oy, rot, sc, 16 - e * 16));
        } else T.push(ClockDigits.glyphT(+ss[i], secCol, ox, oy, rot, sc, 0));
      }
    }
    ClockDigits.drawGlyphs(g, T, 0, 0, 63, secMode === 1 ? 31 : 31);
    if (secMode === 2) { // seconds: a thin bar filling along the bottom edge once a minute
      const ms = (state.msBase !== undefined && state.lastS === t.s) ? nowMs - state.msBase : 0;
      if (state.lastS !== t.s) { state.lastS = t.s; state.msBase = nowMs; }
      const fill = Math.min(64, (t.s + Math.min(999, ms) / 1000) / 60 * 64);
      const track = g.tint(th.mut[0] * 0.22, th.mut[1] * 0.22, th.mut[2] * 0.22), acc = g.tint(...th.acc);
      for (let x = 0; x < 64; x++) g.px(x, 31, x < Math.floor(fill) ? acc : track);
      if (fill >= 1) g.px(Math.min(63, Math.floor(fill)), 31, g.tint(...th.br));
    }
  }

  // ======================= stocks (unchanged design, ported) =======================
  function drawStock(g, S, st) {
    const up = st.change >= 0;
    const upC = g.rgb(...root.UPDN[0]), dnC = g.rgb(...root.UPDN[1]);
    const color = up ? upC : dnC;
    const pct = Math.abs(st.change).toFixed(2) + '%';
    const pw = g.classicW(pct, 1);
    const arrowW = 6, blockW = arrowW + 2 + pw, blockX = 64 - 1 - blockW;
    if (up) g.fillTri(blockX, 6, blockX + arrowW, 6, blockX + 3, 1, color); else g.fillTri(blockX, 1, blockX + arrowW, 1, blockX + 3, 6, color);
    g.setFont(null); g.setTextSize(1); g.setTextColor(color); g.setCursor(blockX + arrowW + 2, 1); g.print(pct);
    g.setTextColor(g.rgb(255, 255, 255));
    if (g.classicW(st.sym, 1) <= blockX - 2) { g.setCursor(1, 1); g.print(st.sym); }
    else { g.setFont('tt'); g.setCursor(1, 6); g.print(st.sym); g.setFont(null); }
    const price = st.price.toFixed(2);
    // (v1.14.0) Prices are back in the sharp classic font.
    let size = g.classicW(price, 2) > 58 ? 1 : 2;
    g.setTextColor(g.rgb(255, 255, 255)); g.setTextSize(size); g.setCursor(2, 9); g.print(price); g.setTextSize(1);
    const hist = st.hist; let lo = Math.min(...hist), hi = Math.max(...hist); if (hi - lo < 0.01) hi = lo + 0.01;
    for (let x = 0; x < 64; x++) {
      const pos = x / 63 * (hist.length - 1), i0 = Math.floor(pos), i1 = Math.min(i0 + 1, hist.length - 1), fr = pos - i0;
      const v = hist[i0] + (hist[i1] - hist[i0]) * fr;
      let y = 29 - Math.floor((v - lo) / (hi - lo) * (29 - 23)); y = Math.max(23, Math.min(29, y));
      const pu = v >= st.prevClose; const c = pu ? root.UPDN[0] : root.UPDN[1];
      g.px(x, y, g.rgb(...c));
      for (let yy = y + 1; yy <= 31; yy++) g.px(x, yy, g.rgb(c[0] / 3, c[1] / 3, c[2] / 3));
    }
  }
  // ======================= sub counter (unchanged design, ported) =======================
  function drawSubCounter(g, S, ch) {
    const th = themeOf(S);
    const nameC = g.tint(...th.mut), numC = g.tint(...th.acc);
    g.setFont(null); g.setTextSize(1); g.setTextColor(nameC);
    g.setCursor(Math.floor((64 - g.classicW(ch.name, 1)) / 2), 1); g.print(ch.name);
    const num = String(ch.count); let size = g.classicW(num, 2) > 62 ? 1 : 2;
    g.setTextSize(size); g.setTextColor(numC); g.setCursor(Math.floor((64 - g.classicW(num, size)) / 2), 9); g.print(num);
    g.setTextSize(1); g.setTextColor(nameC); g.setCursor(Math.floor((64 - g.classicW('subs', 1)) / 2), 24); g.print('subs');
  }

  root.Screens = { THEMES, themeOf, drawWeather, drawWeatherNow, drawWeatherForecast, drawWxIconBig, drawWxIconSmall, forecastIconCode, drawClock, drawStock, drawSubCounter, conditionLabel, category, clockDigits };
})(typeof window !== 'undefined' ? window : globalThis);
