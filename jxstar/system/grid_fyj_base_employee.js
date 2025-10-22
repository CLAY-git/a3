Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_employee_state = Jxstar.findComboData('fyj_employee_state');
	var Datausersex = Jxstar.findComboData('usersex');
	var Datafyj_nationality = Jxstar.findComboData('fyj_nationality');
	var Datafyj_marriage = Jxstar.findComboData('fyj_marriage');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_base_employee__fyj_auditing',type:'string'}},
	{col:{header:'在职状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_employee_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_employee_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_employee_state.length; i++) {
				if (Datafyj_employee_state[i][0] == value)
					return Datafyj_employee_state[i][1];
			}
		}}, field:{name:'fyj_base_employee__fyj_is_out',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_employee__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_employee__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_employee__fyj_edit_dept',type:'string'}},
	{col:{header:'工号', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_employee_code',type:'string'}},
	{col:{header:'姓名', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_employee_name',type:'string'}},
	{col:{header:'部门', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_dept_name',type:'string'}},
	{col:{header:'身份证', width:191, sortable:true}, field:{name:'fyj_base_employee__fyj_idcard',type:'string'}},
	{col:{header:'劳动合同编号', width:121, sortable:true}, field:{name:'fyj_base_employee__fyj_contract_code',type:'string'}},
	{col:{header:'性别', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datausersex
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datausersex[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datausersex.length; i++) {
				if (Datausersex[i][0] == value)
					return Datausersex[i][1];
			}
		}}, field:{name:'fyj_base_employee__fyj_sex',type:'string'}},
	{col:{header:'职务', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_duty',type:'string'}},
	{col:{header:'电话', width:125, sortable:true}, field:{name:'fyj_base_employee__fyj_phone_code',type:'string'}},
	{col:{header:'手机', width:145, sortable:true}, field:{name:'fyj_base_employee__fyj_mob_code',type:'string'}},
	{col:{header:'邮箱', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_email',type:'string'}},
	{col:{header:'年龄', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_age',type:'string'}},
	{col:{header:'民族', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_nationality
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_nationality[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_nationality.length; i++) {
				if (Datafyj_nationality[i][0] == value)
					return Datafyj_nationality[i][1];
			}
		}}, field:{name:'fyj_base_employee__fyj_nationality',type:'string'}},
	{col:{header:'出生日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_employee__fyj_birth_date',type:'date'}},
	{col:{header:'QQMSN', width:100, sortable:true}, field:{name:'fyj_base_employee__fyj_qqmsn',type:'string'}},
	{col:{header:'入职日期', width:138, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_employee__fyj_in_date',type:'date'}},
	{col:{header:'试用到期日', width:164, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_employee__fyj_test_enddate',type:'date'}},
	{col:{header:'离职日期', width:131, sortable:true}, field:{name:'fyj_base_employee__fyj_out_date',type:'string'}},
	{col:{header:'离职原因', width:161, sortable:true}, field:{name:'fyj_base_employee__fyj_out_reason',type:'string'}},
	{col:{header:'婚否', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_marriage
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_marriage[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_marriage.length; i++) {
				if (Datafyj_marriage[i][0] == value)
					return Datafyj_marriage[i][1];
			}
		}}, field:{name:'fyj_base_employee__fyj_marriage',type:'string'}},
	{col:{header:'籍贯', width:144, sortable:true}, field:{name:'fyj_base_employee__fyj_hometown',type:'string'}},
	{col:{header:'通讯地址', width:195, sortable:true}, field:{name:'fyj_base_employee__fyj_attn_address',type:'string'}},
	{col:{header:'学历', width:166, sortable:true}, field:{name:'fyj_base_employee__fyj_education',type:'string'}},
	{col:{header:'备注', width:176, sortable:true}, field:{name:'fyj_base_employee__fyj_memo',type:'string'}},
	{col:{header:'银行帐号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_employee__fyj_blank_code',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_employee_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_edit_deptid',type:'string'}},
	{col:{header:'部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_dept_id',type:'string'}},
	{col:{header:'账号id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_user_id',type:'string'}},
	{col:{header:'照片', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_employee__fyj_photo',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_employee__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_employee__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_employee__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_employee'
	};
	
	
	config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_employee&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_base_employee__fyj_employee_id'); 
                var auditing = records[i].get('fyj_base_employee__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    },
    
    do_out: function() {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
        if (!JxUtil.selectone(records)) return;
        var brrow_state = records[0].get('fyj_base_employee__fyj_is_out');
        if(brrow_state=='2'){
            JxHint.alert(jx.project.tip1);//选择的记录中存在已离职的员工
            return;
        }
	    this.createWindow();
	},
    createWindow: function() {
        var printForm = new Ext.form.FormPanel({
			id: 'node_do_out',
			style: 'padding:20px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
				{xtype:'textarea', fieldLabel:jx.project.tip2, name:'fyj_base_employee__fyj_out_reason', anchor:'90%',allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',  height:60, maxLength:200}
			]
		});
				
		//添加缺省值
		var form = printForm.getForm();	
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	jx.project.tip2,
			layout:'fit',
			width:400,
			height:220,
			resizable: true,
			modal: true,
			closeAction:'close',
			items:[printForm],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exeCheck(form);
					self.grid.getStore().reload();
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    exeCheck: function(form) {	
	 	var self = this;
		var records = this.grid.getSelectionModel().getSelections();
		var fyj_out_reason = form.findField('fyj_base_employee__fyj_out_reason').getValue();
  		//设置请求的参数
		var params = 'funid=fyj_base_employee&fyj_out_reason='+fyj_out_reason+'&fyj_employee_id='+records[0].get('fyj_base_employee__fyj_employee_id')+'&pagetype=grid&eventcode=do_out'; 
        var endcall = function(data) {
		   //重新加载数据
		   self.grid.getStore().reload();
		};
		//发送请求
        //alert(params);
		Request.postRequest(params, endcall);
	},
}

config.initpage = function(gridNode){
    var grid = gridNode.page;
    var event = gridNode.event;


    event.on('afterimport', function(e, retData){
        var self = this;
        if (Ext.isEmpty(retData)|| Ext.isEmpty(retData.data)|| retData.data.length == 0) return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if(retData.destFunId == 'sys_user'){
            params = 'funid=fyj_base_employee&newkeyid='+ newkeyid +'&pagetype=grid&eventcode=afImpUser';
            var hdcall = function(data){
            	retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}