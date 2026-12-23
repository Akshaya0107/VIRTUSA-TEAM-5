import java.util.*;

class RemoveDuplicates {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter array size: ");
        int n = sc.nextInt();

        Set<Integer> set = new LinkedHashSet<>();

        System.out.println("Enter array elements:");

        for (int i = 0; i < n; i++) {
            set.add(sc.nextInt());
        }

        System.out.println("Array after removing duplicates:");
        System.out.println(set);
    }
}