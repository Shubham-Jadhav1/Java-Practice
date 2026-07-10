import java.util.*;
public class whileLoops1 {
    public static void main(String[] args) {
       Scanner sc = new Scanner(System.in);
       System.out.println("Enter Number");
       int count = 1;
       int range = sc.nextInt();
       while (count <= range) {
        System.out.print(count + " ");
        count++;
       }
    }
}
