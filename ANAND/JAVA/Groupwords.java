import java.util.*;

class Groupwords {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of words: ");
        int n = sc.nextInt();

        Map<Character, List<String>> map = new LinkedHashMap<>();

        System.out.println("Enter words:");

        for (int i = 0; i < n; i++) {
            String word = sc.next();

            char first = word.charAt(0);

            if (!map.containsKey(first)) {
                map.put(first, new ArrayList<>());
            }

            map.get(first).add(word);
        }

        System.out.println("Grouped words:");
        System.out.println(map);
    }
}