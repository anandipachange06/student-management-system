import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class StudentServlet extends HttpServlet {
protected void doPost(HttpServletRequest req, HttpServletResponse res)
throws ServletException, IOException {

String name = req.getParameter("name");
String email = req.getParameter("email");
String course = req.getParameter("course");

try{
Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/student_db","root","");
PreparedStatement ps = con.prepareStatement("INSERT INTO students(name,email,course) VALUES(?,?,?)");
ps.setString(1,name);
ps.setString(2,email);
ps.setString(3,course);
ps.executeUpdate();

res.sendRedirect("view");

}catch(Exception e){
e.printStackTrace();
}
}
}