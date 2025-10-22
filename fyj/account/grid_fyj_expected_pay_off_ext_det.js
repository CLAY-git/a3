Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_supplier_account = Jxstar.findComboData('fyj_supplier_account');

	var cols = [
	{col:{header:'单据类型', width:95, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_supplier_account
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_supplier_account[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_supplier_account.length; i++) {
				if (Datafyj_supplier_account[i][0] == value)
					return Datafyj_supplier_account[i][1];
			}
		}}, field:{name:'fyj_expected_pay_off_ext_det__fyj_order_type',type:'string'}},
	{col:{header:'来源单号', width:110, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_src_code',type:'string'}},
	{col:{header:'订单号', width:125, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_order_code',type:'string'}},
	{col:{header:'货品编码', width:141, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:136, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:45, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_unit',type:'string'}},
	{col:{header:'出库数量', width:75, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_ext_det__fyj_out_num',type:'float'}},
	{col:{header:'单价', width:67, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_ext_det__fyj_price',type:'float'}},
	{col:{header:'出库金额', width:82, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_ext_det__fyj_money',type:'float'}},
	{col:{header:'工序编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_process_code',type:'string'}},
	{col:{header:'工序名称', width:100, sortable:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_process_name',type:'string'}},
	{col:{header:'待核销金额', width:84, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_ext_det__fyj_not_money',type:'float'}},
	{col:{header:'*核销金额', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_expected_pay_off_ext_det__fyj_flow_money',type:'float'}},
	{col:{header:'备注', width:138, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_expected_pay_off_ext_det__fyj_memo',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_product_id',type:'string'}},
	{col:{header:'工序id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_process_id',type:'string'}},
	{col:{header:'核销单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_off_id',type:'string'}},
	{col:{header:'来源明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_src_det_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_order_det_id',type:'string'}},
	{col:{header:'来源单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_det_id',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_expected_pay_off_ext_det__fyj_order_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_expected_pay_off_ext_det'
	};
	
	config.param.substat = true;

	config.eventcfg = {
    dataImportParam: function (srcNodeId) {
		var pform = JxUtil.getParentForm(this.grid);
		var fyj_off_id = pform.get('fyj_expected_pay_off__fyj_off_id');
		var fyj_supplier_id = pform.get('fyj_expected_pay_off__fyj_supplier_id');
        var options = {
			whereSql: "v_pur_items.fyj_supplier_id = ? and v_pur_items.fyj_need_flow = '1' and v_pur_items.fyj_det_id not in (select fyj_src_det_id from fyj_expected_pay_off_ext_det where fyj_off_id = ?)",
			whereValue: fyj_supplier_id+";"+fyj_off_id,
			whereType: 'string;string',
        };
        return options;
    }
}

config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('aftersave', function(e) {
        var params = "funid=fyj_expected_pay_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_pay_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
    
    event.on('afterdelete', function(e) {
        var params = "funid=fyj_expected_pay_off_ext_det&eventcode=updateMainAccMoney&fyj_off_id="+e.grid.fkValue;
        var hdcall = function(data){
            var pform = JxUtil.getParentForm(e.grid);
            pform.findField('fyj_expected_pay_off__fyj_toff_money').osetValue(data.fyj_actually_money);
        }
        Request.postRequest(params, hdcall);
    });
}

var storeNumrenderTask2 = function (val, metaData, record) {
    var fyj_out_id = record.get('fyj_expected_pay_off_ext_det__fyj_src_id');
    var fyj_order_type = record.get('fyj_expected_pay_off_ext_det__fyj_order_type');
	var type = "";
    if (fyj_order_type == '1') {
        type = '1';
    } else if (fyj_order_type == '2') {
        type = '2';
    } else if (fyj_order_type == '4') {
        type = '5';
    }else if (fyj_order_type == '5') {
        type = '6';
    }else if (fyj_order_type == '6') {
        type = '9';
    }else if (fyj_order_type == '7') {
        type = '10';
    }
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.toOrder( \'' + type + '\',\'' + fyj_out_id + '\')">' + val + '</a>';
    return html;
};

var storeNumrenderTask = function (val, metaData, record) {
    var fyj_order_id = record.get('fyj_expected_pay_off_ext_det__fyj_order_id');
    var fyj_order_type = record.get('fyj_expected_pay_off_ext_det__fyj_order_type');
	var type = "";
	if(fyj_order_type == '1'||fyj_order_type == '2'){
		type = "1";
	}else if(fyj_order_type == '4'||fyj_order_type == '5'){
		type = "2";
	}else if(fyj_order_type == '6'||fyj_order_type == '7'){
		type = "3";
	}
    var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
    var html = '<a href="#" style=\'color:#0080FF;\' ' + chgcolor + ' onclick="JxUtil.showPurEntrustOrder( \''+type+'\',\'' + fyj_order_id + '\')">' + val + '</a>';
    return html;
};

for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_expected_pay_off_ext_det__fyj_src_code') {
        cols[i].col.renderer = storeNumrenderTask2;
    } else if (cols[i].field.name == 'fyj_expected_pay_off_ext_det__fyj_order_code') {
        cols[i].col.renderer = storeNumrenderTask;
    }
}
		
	return new Jxstar.GridNode(config);
}