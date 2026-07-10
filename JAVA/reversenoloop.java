public class reversenoloop {
    public static void main(String[] args) {
        int i = 10899;
        while (i > 0) {
            int lastDigit = i % 10;
            System.out.print(lastDigit);
            i = i / 10;
        }

    }
}
