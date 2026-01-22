import java.util.*;
public class Condition{
    public static void main(string args[]){
      Scanner sc= new scanner(system.in);
      int age = sc.nextInt();
      if (age>18 && age<=60) {
        System.out.println("Adult");
      }else if(age<18){
        System.out.println("Not an Adult");
      }
      else{
        System.out.println("Old");
      }
    }
}
