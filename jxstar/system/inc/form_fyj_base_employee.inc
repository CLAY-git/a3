config.eventcfg={
    revokeOrder:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_base_employee__fyj_employee_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_base_employee__fyj_auditing');
        if(auditing!='3'){
            JxHint.alert(jx.project.notcheck);
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                record.set("fyj_base_employee__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_base_employee&eventcode=revokeOrder&keyid='+keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {
            if (btn == 'yes') hdcall();
        });   
	}
}


config.initpage = function(formNode){ 
    var form = formNode.page.getForm();
     var event = formNode.event; 
	 var page = formNode.page;
     event.on('beforecreate', function(event) { 
        var form = event.form; 
        var tree = JxUtil.getLayoutTree(page); 
		var node = tree.selModel.selNode;
		if(node == null) {
			//打开form的来源事件，在布局页面中切换tab时需要判断
			form.srcEvent = '';
			var tabpanel = page.findParentByType('tabpanel');
			if (tabpanel == null) return;
			var gridpanel = tabpanel.getComponent(0);
			if (gridpanel == null) return;
			var gridpage = gridpanel.getComponent(0);
			if (gridpage == null || !gridpage.isXType('grid')) return;
			//form.myRecord = null;
			//切换到grid页面
			tabpanel.activate(gridpanel);
		    JxHint.alert("请选择部门!");
		    return false;
		}
        var attr = tree.selModel.selNode.attributes;		
       	var moduleId = attr.id; 
		
		var node_text = attr.text;
		var node_no = attr.prtype_no;
    //    JxHint.alert("制品分类id!"+moduleId+"制品分类编码!"+node_code+"类码!"+node_no+"分类名称!"+node_text);
        // 在树形页面定义 中，定义的附加值 ，在这里可以取到
         
        form.findField('fyj_base_employee__fyj_dept_id').setValue(moduleId); 
        form.findField('fyj_base_employee__fyj_dept_name').setValue(node_text);
	    return true;		
    });
    
    var isIdCardNo = function(num){
		num = num.toUpperCase();           //身份证号码为15位或者18位，15位时全为数字，18位前17位为数字，最后一位是校验位，可能为数字或字符X。       
		if (!(/(^\d{15}$)|(^\d{17}([0-9]|X)$)/.test(num))) {    
			alert(jx.project.tip3);//身份证号长度不正确或不符合规定！
			return false;        
		} 
		//下面分别分析出生日期
		var len, re;
		len = num.length; 
		if (len == 15) {
			re = new RegExp(/^(\d{6})(\d{2})(\d{2})(\d{2})(\d{3})$/);
			var arrSplit = num.match(re);  //检查生日日期是否正确
			var dtmBirth = new Date('19' + arrSplit[2] + '/' + arrSplit[3] + '/' + arrSplit[4]);
			var bGoodDay; bGoodDay = (dtmBirth.getYear() == Number(arrSplit[2])) && ((dtmBirth.getMonth() + 1) == Number(arrSplit[3])) && (dtmBirth.getDate() == Number(arrSplit[4]));
			if (!bGoodDay) {        
				alert(jx.project.tip4);//身份证号的出生日期不对！           
				return false;
			}
		}
		if (len == 18) {
			re = new RegExp(/^(\d{6})(\d{4})(\d{2})(\d{2})(\d{3})([0-9]|X)$/);
			var arrSplit = num.match(re);  //检查生日日期是否正确
			var dtmBirth = new Date(arrSplit[2] + "/" + arrSplit[3] + "/" + arrSplit[4]);
			var bGoodDay; bGoodDay = (dtmBirth.getFullYear() == Number(arrSplit[2])) && ((dtmBirth.getMonth() + 1) == Number(arrSplit[3])) && (dtmBirth.getDate() == Number(arrSplit[4]));
			if (!bGoodDay) {
				alert(jx.project.tip4);//身份证号的出生日期不对！         
				return false;
			}
		}
		return true;
    }
  
    var getBirthdayFromIdCard = function(){
        var idCard = form.findField('fyj_base_employee__fyj_idcard').getValue();
        var birthday = "";  
        if(idCard != null && idCard != ""){  
            if(idCard.length == 15){  
                birthday = "19"+idCard.substr(6,6);  
            } else if(idCard.length == 18){  
                birthday = idCard.substr(6,8);  
            }  

            birthday = birthday.replace(/(.{4})(.{2})/,"$1-$2-");  
        }  

        return birthday;  
	};
    
    var getAge = function(day){
        var birthday=new Date(day.replace(/-/g, "\/")); 
        var d=new Date(); 
        var age = d.getFullYear()-birthday.getFullYear()-((d.getMonth()<birthday.getMonth()|| d.getMonth()==birthday.getMonth() && d.getDate()<birthday.getDate())?1:0);
    	return age;
    }
    
    var getSex = function(){
        var idCard = form.findField('fyj_base_employee__fyj_idcard').getValue();
         if (parseInt(idCard.substr(16, 1)) % 2 == 1) {
             //男
             return "1";
         } else {
             //女
             return "0";
         }
    }
    
	var id_card = form.findField('fyj_base_employee__fyj_idcard');
    id_card.on('change', function(event){
		var id_card_v = id_card.getValue();
		if(!isIdCardNo(id_card_v)){
			return ;
		}
		var birthday = getBirthdayFromIdCard();
		var sex = getSex();
		var age = getAge(birthday);
		form.findField('fyj_base_employee__fyj_birth_date').setValue(birthday);
		form.findField('fyj_base_employee__fyj_sex').setValue(sex);
		form.findField('fyj_base_employee__fyj_age').setValue(age);
    });
    
};	