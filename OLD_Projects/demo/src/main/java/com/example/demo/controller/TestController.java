package com.example.demo.controller;

import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {
	
	@PostMapping("/")
    public void addBook(@RequestBody Image imgage) {
		
		System.out.println(imgage.getName());
		
		writeImage(imgage.getName());
        
    }

	private void writeImage(String imageUrl) {
		//String imageUrl = "https://cdn.discordapp.com/attachments/1135126408243458098/1136857323592220792/zeemediaseo_super_man_and_Thanos_fighting_with_ironman_and_thor_08c956ae-571f-4ec8-a54e-11f767bbfe41.png";
	    String destinationFile = "myimage.jpg";

	    URL url;
		try {
			url = new URL(imageUrl);
			InputStream is = url.openStream();
		    OutputStream os = new FileOutputStream(destinationFile);

		    byte[] b = new byte[2048];
		    int length;

		    while ((length = is.read(b)) != -1) {
		        os.write(b, 0, length);
		    }

		    is.close();
		    os.close();
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

}
