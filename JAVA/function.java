import java.util.*;
public class function {
    // public static void helloworld() {
    //     System.out.println("Hello World");
    //     System.out.println("Hello World");
    //     System.out.println("Hello World");
    // }




    // public static void main(String[] args) {
    //     helloworld();
    // }

    public static void calculateSum(int num1, int num2) {
        int sum = num1 + num2;
        System.out.println("Sum is: " + sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter First Number");
        int a = sc.nextInt();
        System.out.println("Enter Second Number");
        int b = sc.nextInt();
        calculateSum(a, b);
        
    }
}