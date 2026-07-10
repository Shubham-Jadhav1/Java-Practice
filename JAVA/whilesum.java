import java.util.*;
public class whilesum {
    public static void main(String[] args) {
        // Scanner sc = new Scanner(System.in);
        // int i = 1;
        // int sum = 0;
        // System.out.println("User Input: ");
        // int n = sc.nextInt();
        // while (i <= n) {
        //     sum += i;
        //     i++;
        // }
        // System.out.print("Sum is: " + sum);

        int count = 0;
       
        Scanner sc = new Scanner(System.in);
         int n = sc.nextInt();

        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                count ++;
            }           
        }

        if (count == 2) {
            System.out.println("Prime no.");
        }
        else {
            System.out.println("not prime no.");
        }
    }
}
