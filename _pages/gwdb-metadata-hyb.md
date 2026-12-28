




  <p> Each hybrid directory contains the <a href="hybrid_info.html"> metadata </a> </li> file 
    defining the properties of the configuration and the waveform for each configuration in 
    a text file. </p>
    
    <p>
    The columns in the text file stand for (see also file header):
       <ul>
      <li>  the dimensionless time t/M  </li> 
      <li>  the real part of the (2,2)-mode </li>  
      <li>  the imaginary part of the (2,2)-mode </li>
      <li>  GW's amplitude </li>
      <li>  GW's phase </li>                         
      </ul>
    </p>   
     
    <p>
    All quantities are given in geometric units G=c=1 
    and rescaled according to the total mass 
    to obtain dimensionless quantities. 
    Consequently, the time is given in terms of the total mass 
    of the system and the amplitude is given as abs(rh/M).   
    </p>




    <table border= 1 class="display" width="100%" cellspacing="0">
	    <thead>
	     <tr><th>General Information</th> <th></th></tr> 
       </thead>		
        <tr> <th> hybrid_name </th> 
        <th> Unique name of each hybrid </th> </tr>	
        <tr> <th> total mass </th> 
        <th> Total mass of the configuration </th> </tr>	
        <tr> <th> mass ratio </th> 
        <th> Mass ratio of the configuration </th> </tr>
        <tr> <th> eos </th> 
        <th> Employed <a href="EOS.html">EOS</a> </th> </tr>	        		                              
        <tr> <th> mass_starA </th> 
        <th> Gravitational mass of the star A </th> </tr>	
        <tr> <th> mass_starB </th> 
        <th> Gravitational mass of the star B </th> </tr>	
        <tr> <th> spin_starA </th> 
        <th> Dimensionless spin of star A given componentwise (x,y,z) </th> </tr>	
        <tr> <th> spin_starB </th> 
        <th> Dimensionless spin of star B given componentwise (x,y,z) </th> </tr>	
        <tr> <th> Lambda_tilde </th> 
        <th> Dimensionless tidal deformability of the system, see e.g. Eq(1) of
		                       <a href="https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.119.161101">
		                       Phys.Rev.Lett. 119 (2017) no.16, 161101  </a> </th> </tr>	
        <tr> <th> kappa2T </th> 
        <th> Tidal coupling constatant as defined in, e.g., Eq.(1) of
		                       <a href="https://arxiv.org/pdf/1402.6244.pdf">Phys.Rev.Lett. 112 (2014) 201101 </a> </th> </tr>	
	    <thead>
	     <tr><th> NR Information</th>  <th> </th> </tr>
       </thead>	        
        <tr> <th> NR_simulation_key </th> 
        <th> Unique identifier of the 
        <a href="database.html"> NR simulation</a> 
		                         </th> </tr>	
		  <tr> <th> NR_bibtex </th> 
        <th> Inspire bibtex key for the publication corresponding to the 
		       NR simulation; to be cited if setup is used during your
		       analysis </th> </tr>	
        <tr> <th> NR_freq_init_Hz </th> 
        <th> NR initial GW frequency of the (2,2)-mode stated in Hz  </th> </tr>	
         <tr> <th> NR_grid_spacing_min </th> 
        <th> Minimal gridspacing in the refinement level
		       covering each neutron star during the NR simulation </th> </tr>	        
       
	    <thead>
	     <tr><th>TEOB Information</th> <th> </th> </tr>
       </thead>	        
        <tr> <th> TEOB_Lambda_starA </th> 
        <th> Tidal deformability of star A given l=2,3,4 
        For the hybrid construction we used solely l=2 and employ 
        the quasi-universal relations of 
        <a href="https://arxiv.org/abs/1311.0872"> 
        K. Yagi Phys. Rev. D 89, 043011 (2014)</a>
        <tr> <th> TEOB_Lambda_starB </th> 
        <th>Tidal deformability of star B given l=2,3,4
        For the hybrid construction we used solely l=2 and employ 
        the quasi-universal relations of 
        <a href="https://arxiv.org/abs/1311.0872"> 
        K. Yagi Phys. Rev. D 89, 043011 (2014)</a>
	</th> </tr>	
        <tr> <th> TEOB_freq_init_Hz </th> 
        <th> TEOB initial GW frequency of the (2,2)-mode stated in Hz </th> </tr>	
	    <thead>
	     <tr><th>Hybrid Constriction</th> <th> </th> </tr>
       </thead>	        
        <tr> <th> Hybrid_freq_Hz </th> 
        <th> Frequency interval over which hybridization 
        between NR and TEOB is performed </th> </tr>	        		
	  </table>






