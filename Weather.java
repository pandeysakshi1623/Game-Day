import java.util.Scanner;
import java.io.File;
import java.io.FileNotFoundException;

class WeatherRecord{
	private String date,city,status;
	private int temp,humidity;
	
	WeatherRecord(String date,String city,int temp,int status,String humidity){
		this.date = date;
		this.city = city;
		this.temp = temp;
		this.status = status;
		this.humidity = humidity;
	}
}

class Weather{
	public static void main(String args[]){
		String fileName = "C:/Users/sap98/Downloads/Data.csv";
		
		try{
			File file = new File(fileName);
			Scanner sc = new Scanner(file);
			
			while(sc.hasNextLine()){
				String line = sc.nextLine();
				String[] fields = line.split(",");
				if(fields.length>1){
					String date = fields[0];
					String city = fields[1];
					try{
						int temp = Integer.parseInt(fields[2]);
						int humidity = Integer.parseInt(fields[3]);
					}
					catch(NumberFormatException f){
						System.out.println(f);
					}
					String status = fields[4];
				}
				
			}
			
			
		}
		catch (FileNotFoundException e) {
            System.err.println("File not found: " + fileName);
        }
	}
}