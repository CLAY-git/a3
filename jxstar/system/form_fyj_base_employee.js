Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Datafyj_employee_state = Jxstar.findComboData('fyj_employee_state');
	var Datausersex = Jxstar.findComboData('usersex');
	var Datafyj_nationality = Jxstar.findComboData('fyj_nationality');
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_marriage = Jxstar.findComboData('fyj_marriage');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'个人信息',
			collapsible:false,
			collapsed:false,
			items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'工号', name:'fyj_base_employee__fyj_employee_code', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'部门', name:'fyj_base_employee__fyj_dept_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sys_dept", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_dept.dept_name;dept_id", "targetField":"fyj_base_employee.fyj_dept_name;fyj_dept_id", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_base_employee.fyj_dept_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_base_employee_form');
						}},
					{xtype:'textfield', fieldLabel:'身份证', name:'fyj_base_employee__fyj_idcard', anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'出生日期', name:'fyj_base_employee__fyj_birth_date', format:'Y-m-d', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'入职日期', name:'fyj_base_employee__fyj_in_date', format:'Y-m-d', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'劳动合同编号', name:'fyj_base_employee__fyj_contract_code', anchor:'100%', maxLength:100},
					{xtype:'combo', fieldLabel:'在职状态', name:'fyj_base_employee__fyj_is_out', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_employee_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_employee_state[0][0]},
					{xtype:'hidden', fieldLabel:'部门id', name:'fyj_base_employee__fyj_dept_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'修改人id', name:'fyj_base_employee__fyj_modify_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'姓名', name:'fyj_base_employee__fyj_employee_name', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'学历', name:'fyj_base_employee__fyj_education', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'年龄', name:'fyj_base_employee__fyj_age', anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'性别', name:'fyj_base_employee__fyj_sex',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datausersex
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datausersex[0][0]},
					{xtype:'datefield', fieldLabel:'试用到期日', name:'fyj_base_employee__fyj_test_enddate', format:'Y-m-d', anchor:'100%'},
					{xtype:'combo', fieldLabel:'民族', name:'fyj_base_employee__fyj_nationality',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_nationality
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_nationality[0][0]},
					{xtype:'textfield', fieldLabel:'离职日期', name:'fyj_base_employee__fyj_out_date', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_base_employee__fyj_employee_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'账号id', name:'fyj_base_employee__fyj_user_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_base_employee__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_base_employee__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_base_employee__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_base_employee__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'职务', name:'fyj_base_employee__fyj_duty', anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'婚否', name:'fyj_base_employee__fyj_marriage',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_marriage
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_marriage[0][0]},
					{xtype:'textfield', fieldLabel:'离职原因', name:'fyj_base_employee__fyj_out_reason', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_base_employee__fyj_edit_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_base_employee__fyj_edit_deptid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'imagefield', fieldLabel:'照片', name:'fyj_base_employee__fyj_photo', anchor:'100%', height:150, maxLength:50},
					{xtype:'textfield', fieldLabel:'银行帐号', name:'fyj_base_employee__fyj_blank_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_base_employee__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_base_employee__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_base_employee__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'联系信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'籍贯', name:'fyj_base_employee__fyj_hometown', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'电话', name:'fyj_base_employee__fyj_phone_code', anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'通讯地址', name:'fyj_base_employee__fyj_attn_address', anchor:'100%', maxLength:200},
					{xtype:'textfield', fieldLabel:'手机', name:'fyj_base_employee__fyj_mob_code', anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'邮箱', name:'fyj_base_employee__fyj_email', anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'QQMSN', name:'fyj_base_employee__fyj_qqmsn', anchor:'100%', maxLength:50}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_base_employee'
	};

	config.param.formWidth = '100%';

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
	
	return new Jxstar.FormNode(config);
}