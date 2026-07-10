import java.util.*;
public class typePromotion {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = 20;
        byte b = (byte) a;
        System.out.println(b);
        int $ = 24;
        System.out.println($);

        int c = sc.nextInt();
        int d = sc.nextInt();
        int e = sc.nextInt();
        int result = (c + d + e) / 3;
        System.out.print("Average is: " + result);


    }
}
