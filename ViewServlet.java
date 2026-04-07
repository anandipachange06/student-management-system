import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import java.sql.*;

public class ViewServlet extends HttpServlet {
protected void doGet(HttpServletRequest req, HttpServletResponse res)
throws ServletException, IOException {

res.setContentType("text/html");
PrintWriter out = res.getWriter();

try{
Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/student_db","root","");
Statement st = con.createStatement();
ResultSet rs = st.executeQuery("SELECT * FROM students");

while(rs.next()){
out.println(rs.getInt(1)+" "+rs.getString(2)+" "+rs.getString(3)+" "+rs.getString(4)+"<br>");
}
}catch(Exception e){
e.printStackTrace();
}
}
}