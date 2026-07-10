import java.util.*;
public class break2 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        do {
            System.out.println("Enter your Number");
            int num = sc.nextInt();
            if (num % 10 == 0) {
                break;
            }
        } while (true);
    }
}
