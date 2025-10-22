Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_out_state = Jxstar.findComboData('fyj_pick_out_state');
	var Datafyj_pick_type = Jxstar.findComboData('fyj_pick_type');

	var cols = [
	{col:{header:'状态', width:76, sortable:true, align:'center',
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
		}}, field:{name:'fyj_product_pick_out__fyj_auditing',type:'string'}},
	{col:{header:'出库状态', width:76, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_out_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_out_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_out_state.length; i++) {
				if (Datafyj_pick_out_state[i][0] == value)
					return Datafyj_pick_out_state[i][1];
			}
		}}, field:{name:'fyj_product_pick_out__fyj_out_state',type:'string'}},
	{col:{header:'出库单号', width:138, sortable:true}, field:{name:'fyj_product_pick_out__fyj_out_code',type:'string'}},
	{col:{header:'拣货单号', width:156, sortable:true}, field:{name:'fyj_product_pick_out__fyj_pick_code',type:'string'}},
	{col:{header:'申请单号', width:124, sortable:true}, field:{name:'fyj_product_pick_out__fyj_apply_code',type:'string'}},
	{col:{header:'来源单号', width:135, sortable:true}, field:{name:'fyj_product_pick_out__fyj_src_code',type:'string'}},
	{col:{header:'交易方', width:154, sortable:true}, field:{name:'fyj_product_pick_out__fyj_trader_name',type:'string'}},
	{col:{header:'出库业务员', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_out_sales_user',type:'string'}},
	{col:{header:'申请人', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_sales_user',type:'string'}},
	{col:{header:'出库仓库', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_house_name',type:'string'}},
	{col:{header:'出库区域', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_area_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_out__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_product_pick_out__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:160, sortable:true}, field:{name:'fyj_product_pick_out__fyj_memo',type:'string'}},
	{col:{header:'来源类型', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_type.length; i++) {
				if (Datafyj_pick_type[i][0] == value)
					return Datafyj_pick_type[i][1];
			}
		}}, field:{name:'fyj_product_pick_out__fyj_src_type',type:'string'}},
	{col:{header:'区域编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out__fyj_area_code',type:'string'}},
	{col:{header:'申请id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_apply_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_edit_userid',type:'string'}},
	{col:{header:'拣货单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_pick_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_out_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_house_id',type:'string'}},
	{col:{header:'申请人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_sales_userid',type:'string'}},
	{col:{header:'区域id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_area_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_src_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_edit_deptid',type:'string'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_product_pick_out__fyj_audit_date',type:'date'}},
	{col:{header:'交易方编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out__fyj_trader_code',type:'string'}},
	{col:{header:'地址', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out__fyj_trader_address',type:'string'}},
	{col:{header:'出库业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_out_sales_userid',type:'string'}},
	{col:{header:'交易方id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_trader_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pick_out__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pick_out__fyj_modify_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_product_pick_out__fyj_before_audit_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pick_out__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_product_pick_out'
	};
	
	config.param.notNullFields = 'fyj_product_pick_out__fyj_edit_date;';
	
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
            var params = 'funid=fyj_product_pick_out&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_product_pick_out__fyj_out_id'); 
                var auditing = records[i].get('fyj_product_pick_out__fyj_auditing');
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
    setInvalid: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selectone(records)) return;
        var fyj_auditing = records[0].get('fyj_product_pick_out__fyj_auditing');
        if(fyj_auditing != '0'){
            JxHint.alert(jx.project.tip109);//该单据已出库，不能执行
            return ;
        }
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_product_pick_out&eventcode=setInvalid&keyid='+records[0].get('fyj_product_pick_out__fyj_out_id');
            Request.postRequest(params, endcall);
        }
       	Ext.Msg.confirm(jx.base.hint,jx.project.tip110, function(btn) {//确定作废当前拣货单吗
            if (btn == 'yes') hdcall();
        }); 
    }
}

var storeNumrenderTask = function(val, metaData, record) {
     var fyj_src_type = record.get('fyj_product_pick_out__fyj_src_type');
     var fyj_src_id = record.get('fyj_product_pick_out__fyj_src_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+fyj_src_id+'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask2 = function(val, metaData, record) {
     var fyj_apply_id = record.get('fyj_product_pick_out__fyj_apply_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPickApply( \''+fyj_apply_id+'\')">'+ val +'</a>';
     return html;
};

var storeNumrenderTask3 = function(val, metaData, record) {
     var fyj_pick_id = record.get('fyj_product_pick_out__fyj_pick_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showPick( \''+fyj_pick_id+'\')">'+ val +'</a>';
     return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_product_pick_out__fyj_src_code') {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_product_pick_out__fyj_apply_code') {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'fyj_product_pick_out__fyj_pick_code') {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}
		
	return new Jxstar.GridNode(config);
}