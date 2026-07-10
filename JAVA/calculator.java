import java.util.*;
public class calculator{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("Enter first number: ");
        int n = sc.nextInt();

        System.out.println("Enter second number: ");
        int m = sc.nextInt();

        System.out.println("Addi: " + (n + m));
        System.out.println("Sub: " + (n - m));
        System.out.println("Mul: " + (n * m));
        System.out.println("Div: " + (n / m));



    }
}