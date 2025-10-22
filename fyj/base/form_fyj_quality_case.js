Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_check_type = Jxstar.findComboData('fyj_check_type');
	var Datafyj_spot_check_type = Jxstar.findComboData('fyj_spot_check_type');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_quality_case__fyj_auditing',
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
					{xtype:'textfield', fieldLabel:'方案名称', name:'fyj_quality_case__fyj_case_name', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'检验类型', name:'fyj_quality_case__fyj_check_type',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_check_type
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_check_type[0][0]},
					{xtype:'combo', fieldLabel:'抽检方式', name:'fyj_quality_case__fyj_spot_check_type',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_spot_check_type
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_spot_check_type[0][0]},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_quality_case__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_quality_case__fyj_case_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'方案编码', name:'fyj_quality_case__fyj_case_code', anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_quality_case__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_quality_case__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'numberfield', fieldLabel:'抽检比率%', name:'fyj_quality_case__fyj_spot_check_rate', anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_quality_case__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'numberfield', fieldLabel:'抽检数量', name:'fyj_quality_case__fyj_spot_check_num', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_quality_case__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_quality_case__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_quality_case__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_quality_case__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_quality_case'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function(formNode){
	
	var myForm = formNode.page.getForm();
	var event = formNode.event;

    var check_type = myForm.findField('fyj_quality_case__fyj_check_type');//多单位控件
    var spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type');//序列号管理控件
    
  	
    var becreate = function(){
        var fyj_check_type = myForm.findField('fyj_quality_case__fyj_check_type').getValue();
        if(fyj_check_type == '1'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }else if(fyj_check_type == '2'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').show();
            var fyj_spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type').getValue();
            if(fyj_spot_check_type == '1'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').show();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }else if(fyj_spot_check_type == '2'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').show();
            }else{
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }
        }else{
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }
    }
    
    event.on('beforecreate', function(event){
        becreate();
	});
	
	event.on('afteraudit', function(formNode) {
        becreate();
    });
	
    check_type.on('change',function(field){
        becreate();
    });
	spot_check_type.on('change',function(field){
        becreate();
	});
};

config.eventcfg = {
    initOther : function() {
        var myForm = this.form;
        var fyj_check_type = myForm.findField('fyj_quality_case__fyj_check_type').getValue();
        if(fyj_check_type == '1'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }else if(fyj_check_type == '2'){
            myForm.findField('fyj_quality_case__fyj_spot_check_type').show();
            var fyj_spot_check_type = myForm.findField('fyj_quality_case__fyj_spot_check_type').getValue();
            if(fyj_spot_check_type == '1'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').show();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }else if(fyj_spot_check_type == '2'){
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').show();
            }else{
                myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            	myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
            }
        }else{
            myForm.findField('fyj_quality_case__fyj_spot_check_type').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_num').hide();
            myForm.findField('fyj_quality_case__fyj_spot_check_rate').hide();
        }
    }
   
}
	
	return new Jxstar.FormNode(config);
}