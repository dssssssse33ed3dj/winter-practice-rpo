from shapely import box, intersection, union, area

def main():
    a = box(0, 0, 3, 3) # от (0,0) до (3,3)
    b = box(2, 2, 5, 5)

    common = intersection(a, b)
    common_area = area(common)

    merged = union(a, b)
    merged_area = area(merged)

    print(f"Площадь пересечения: {common_area}")
    print(f"Площадь объединения: {merged_area}")
    print(f"Участки касаются: {a.touches(b)}")
    
if __name__ == "__main__":
    main()
